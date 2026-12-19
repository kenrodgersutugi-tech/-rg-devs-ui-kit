import type { ButtonHTMLAttributes, ReactNode } from 'react'
type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary'|'secondary'|'ghost'|'danger'; size?: 'sm'|'md'|'lg' }
export function Button({variant='primary',size='md',className='',...props}:ButtonProps){return <button className={`rg-button rg-${variant} rg-${size} ${className}`} {...props}/>}
export function Panel({title,eyebrow,children}:{title:string;eyebrow?:string;children:ReactNode}){return <section className="panel">{eyebrow&&<small className="eyebrow">{eyebrow}</small>}<h3>{title}</h3>{children}</section>}
export function Status({children,tone='green'}:{children:ReactNode;tone?:'green'|'blue'|'amber'|'red'}){return <span className={`status ${tone}`}><i/>{children}</span>}
export function TextField({label,hint,...props}:{label:string;hint?:string}&React.InputHTMLAttributes<HTMLInputElement>){return <label className="field">{label}<input {...props}/>{hint&&<small>{hint}</small>}</label>}
export function StatCard({label,value,detail}:{label:string;value:string;detail:string}){return <article className="stat"><small>{label}</small><strong>{value}</strong><span>{detail}</span></article>}