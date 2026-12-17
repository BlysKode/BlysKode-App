const STACK = [
  'React', 'Next.js', 'Node.js', 'React Native', 'Python', 'Claude',
  'OpenAI', 'AWS', 'Azure', 'Kubernetes', 'Terraform',
]

export default function Stack() {
  return (
    <section className="py-6 sm:py-7" aria-labelledby="stack-heading">
      <div className="shell">
        <p id="stack-heading" className="text-[0.95rem] font-semibold text-[#7dd3fc]">
          The stack we work in every day
        </p>
        <ul className="mt-4 flex flex-wrap gap-2.5 sm:grid sm:grid-cols-4 sm:gap-x-6 sm:gap-y-3.5 lg:grid-cols-6">
          {STACK.map((item) => (
            <li key={item} className="pill">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
