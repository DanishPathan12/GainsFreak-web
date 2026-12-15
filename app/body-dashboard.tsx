import { bodyEstimates, BodyProfile } from './body';

type BodySnapshot = BodyProfile & { date: string };
const dateString = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const display = (n: number | null, unit = '') => n === null ? '—' : `${Math.round(n).toLocaleString()}${unit}`;

export function BodyDashboard({ profile, snapshots, unavailable, onEdit }: { profile: BodyProfile | null; snapshots: BodySnapshot[]; unavailable: boolean; onEdit: () => void }) {
  const estimates = bodyEstimates(profile);
  const today = new Date();
  const months = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(today.getFullYear(), today.getMonth() - 5 + i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const latest = snapshots.filter(s => s.date.startsWith(key) && s.date <= dateString(today)).sort((a, b) => b.date.localeCompare(a.date))[0];
    return { key, label: d.toLocaleString('en', { month: 'short' }).toUpperCase(), fat: latest ? bodyEstimates(latest).bodyFat : null, date: latest?.date };
  });
  const fatMax = Math.ceil(Math.max(10, ...months.map(m => m.fat ?? 0)));
  const values = [{ label: 'RESTING BMR', value: estimates.bmr, color: '#718466' }, { label: 'MAINTENANCE', value: estimates.tdee, color: '#c9f56a' }, { label: 'CURRENT INTAKE', value: profile?.calorieIntake ?? null, color: '#f1bd73' }];
  const maxCalories = Math.max(1, ...values.map(v => v.value ?? 0));
  const weekly = estimates.deficit === null ? null : estimates.deficit * 7;
  const magnitude = weekly === null ? 0 : Math.abs(weekly);
  return <>
    {unavailable && <div className="error" role="status">Body history is unavailable. Update the API server and apply its database migrations to enable tracking.</div>}<p className="eyebrow">YOUR BODY &amp; NUTRITION</p><h2>Body<span>.</span></h2><p className="subtitle">A visual look at your saved measurements and energy estimates.</p>
    <div className="profile-card body-hero"><p className="eyebrow">BODY FAT · US NAVY METHOD</p><p className="body-big">{estimates.bodyFat === null ? '—' : `${estimates.bodyFat.toFixed(1)}%`}</p><div className="body-track" aria-hidden="true"><div className="body-fill" style={{ width: `${estimates.bodyFat ?? 0}%`, backgroundColor: '#c9f56a' }}/></div><div className="body-spread body-small"><span>0%</span><span>100%</span></div><p className="body-note">{profile?.sex === 'female' ? 'This Navy estimate uses the male equation; the female equation requires a hip measurement.' : 'Male estimate from height, waist and neck. Measure after a normal exhale.'}</p></div>
    <div className="section"><div><p className="eyebrow">LATEST SAVED MEASUREMENT EACH MONTH</p><h3>Body fat over 6 months</h3></div></div><div className="card"><div className="body-spread body-small"><span>BODY FAT %</span><span>SCALE 0–{fatMax}%</span></div><div className="body-columns" role="img" aria-label={`Body fat over six months: ${months.map(m => `${m.label} ${m.fat === null ? 'no measurement' : `${m.fat.toFixed(1)} percent on ${m.date}`}`).join(', ')}`} >{months.map(m=><div className="body-column" key={m.key}><span className="body-bar-value">{m.fat === null ? '—' : m.fat.toFixed(1)}</span><div className="body-bar-area"><div className={`body-bar ${m.fat === null ? 'empty' : ''}`} style={{height: m.fat === null ? '2px' : `${Math.max(2, m.fat / fatMax * 100)}%`}}/></div><span className="body-small">{m.label}</span></div>)}</div><p className="body-note">Save your profile as measurements change to build this history. Empty months have no saved measurement.</p></div>
    <div className="section"><div><p className="eyebrow">ESTIMATED KCAL / DAY</p><h3>Your calorie picture</h3></div></div><div className="card">{values.map(v=><div className="body-compare" key={v.label}><div className="body-spread"><span className="body-label">{v.label}</span><strong>{display(v.value, ' kcal')}</strong></div><div className="body-track" aria-hidden="true"><div className="body-fill" style={{ width: `${v.value === null ? 0 : v.value / maxCalories * 100}%`, backgroundColor: v.color }}/></div></div>)}<p className="body-note">BMR is energy used at rest. Maintenance uses your activity level, including exercise. Intake is the daily amount saved in your profile.</p></div>
    <div className="section"><div><p className="eyebrow">PROJECTED FROM CURRENT DAILY VALUES</p><h3>Weekly calorie balance</h3></div></div><div className="card"><p className="body-balance">{weekly === null ? '—' : `${display(magnitude)} kcal`}</p><p className="body-label">{weekly === null ? 'ADD MAINTENANCE AND INTAKE' : weekly > 0 ? 'ESTIMATED WEEKLY DEFICIT' : weekly < 0 ? 'ESTIMATED WEEKLY SURPLUS' : 'ESTIMATED MAINTENANCE'}</p><div className="body-track body-week-track" aria-hidden="true"><div className="body-fill" style={{ width: `${weekly === null ? 0 : Math.min(100, magnitude / Math.max(1, (estimates.tdee ?? 0) * 7) * 100)}%`, backgroundColor: weekly !== null && weekly < 0 ? '#f1bd73' : '#c9f56a' }}/></div><p className="body-note">Daily difference × 7. This is a projection, not a record of food eaten. {weekly !== null ? `Roughly ${Math.abs(weekly / 7700).toFixed(2)} kg per week or ${Math.abs(weekly / 7 * 30 / 7700).toFixed(2)} kg per 30 days in fat-equivalent ${weekly < 0 ? 'gain' : 'loss'}; actual changes vary.` : ''}</p></div>
    <div className="section"><div><p className="eyebrow">BASED ON TRACKED WEIGHT CHANGE</p><h3>Observed maintenance</h3></div></div><div className="card"><p className="body-balance">{display(estimates.observed, ' kcal/day')}</p><p className="body-note">From average intake and weight change over your saved tracking period. Use weekly average weights over 3–4 weeks.</p></div>
    <p className="body-note body-edit-note">Estimates are for adults. Complete your profile to unlock the charts.</p><button className="secondary" onClick={onEdit}>EDIT PROFILE →</button>
  </>;
}
export type { BodySnapshot };
