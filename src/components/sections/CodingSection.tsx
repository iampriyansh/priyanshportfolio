"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import type { FormEvent, ReactNode } from "react"
import { Terminal } from "lucide-react"
import { resume } from "@/data/resume"
import { SectionHeading } from "./SectionHeading"

const { profile, skills, experience, projects } = resume

const commands = {
  whoami: () => <>{profile.fullName} · {profile.primaryRole}<br />{profile.location} · {profile.availability}</>,
  skills: () => <ul>{skills.map((group) => <li key={group.name}><strong>{group.name}</strong> — {group.skills.join(", ")}</li>)}</ul>,
  projects: () => <ul>{projects.map((project) => <li key={project.id}><Link href={`/projects/${project.id}`} prefetch={false}>{project.title}</Link>{project.year && ` (${project.year})`}</li>)}</ul>,
  experience: () => <ul>{experience.map((entry) => <li key={entry.org}>{entry.role} @ {entry.org} · {entry.period}</li>)}</ul>,
  resume: () => <a href={resume.driveUrl} target="_blank" rel="noreferrer">Open resume in Google Drive</a>,
  contact: () => <><a href={`mailto:${profile.email}`}>{profile.email}</a> · <a href={profile.phoneHref}>{profile.phone}</a></>,
  help: () => <>Commands: whoami, skills, projects, experience, resume, contact, help, clear.</>,
} satisfies Record<string, () => ReactNode>

type Command = keyof typeof commands
type Entry = { id: number; input: string; output: ReactNode }
type History = { entries: Entry[]; nextId: number }

export function CodingSection() {
  const [input, setInput] = useState("")
  const [history, setHistory] = useState<History>({ entries: [], nextId: 0 })

  const log = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight
  }, [history.entries])

  function execute(text: string) {
    const entered = text.trim()
    const command = entered.toLowerCase()
    if (!command) return
    setInput("")
    if (command === "clear") {
      setHistory((previous) => ({ ...previous, entries: [] }))
      return
    }

    const output = Object.hasOwn(commands, command)
      ? commands[command as Command]()
      : <>Unknown command: {entered}. Try <strong>help</strong>.</>
    setHistory(({ entries, nextId }) => ({
      entries: [...entries.slice(-5), { id: nextId, input: entered, output }],
      nextId: nextId + 1,
    }))
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    execute(input)
  }

  return (
    <section className="section shell playground" aria-labelledby="playground-title">
      <SectionHeading id="playground-title" label="Playground" title="Developer terminal">
        Run a command to explore my skills, projects, and experience.
      </SectionHeading>
      <div className="terminal panel" data-reveal>
        <div className="terminal-header"><Terminal size={17} /> portfolio.sh</div>
        <div className="terminal-main">
          <p className="terminal-welcome">{commands.whoami()}</p>
          <div className="terminal-shortcuts" aria-label="Terminal commands">
            {Object.keys(commands).map((command) => <button key={command} type="button" onClick={() => execute(command)}>{command}</button>)}
          </div>
          <div className="terminal-log" ref={log} role="log" aria-label="Command history">
            {history.entries.map((entry) => (
              <div className="terminal-entry" key={entry.id}><p><b aria-hidden="true">$ </b>{entry.input}</p><div>{entry.output}</div></div>
            ))}
          </div>
          <form className="terminal-form" onSubmit={submit}>
            <label htmlFor="terminal-command"><span className="sr-only">Terminal command</span><span aria-hidden="true">$</span></label>
            <input id="terminal-command" placeholder="Type a command" value={input} onChange={(event) => setInput(event.target.value)} autoComplete="off" autoCapitalize="none" spellCheck={false} maxLength={100} />
            <button className="button" type="submit">Run</button>
          </form>
        </div>
      </div>
    </section>
  )
}
