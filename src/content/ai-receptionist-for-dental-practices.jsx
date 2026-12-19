import { Link } from 'react-router-dom'

export default function Post() {
  return (
    <>
      <p>
        An AI receptionist for a dental practice answers the calls your front desk cannot reach,
        including lunch cover, check in rushes and after hours enquiries, then books routine
        appointments into your real schedule or captures a callback request with the details your
        team needs. It works best as overflow help for your staff, not as a replacement for them,
        with clear rules for handing pain, clinical questions and emergencies to a person fast.
      </p>
      <p>
        The moment that loses new patients is rarely dramatic. The phone rings while the desk is
        checking in a patient, taking a payment and answering a question from the waiting room.
        The caller hears voicemail, hangs up and rings the next practice on the list. An AI
        receptionist exists to cover exactly those minutes, plus the evenings and weekends when
        new patient enquiries still arrive.
      </p>

      <h2>What does an AI receptionist do for a dental practice?</h2>
      <ul>
        <li>
          <strong>Answers overflow and after hours calls:</strong> in your practice name, with your
          hours, locations, parking and new patient information.
        </li>
        <li>
          <strong>Books routine appointments:</strong> cleanings, exams and consults into open
          slots in your practice management system, where the integration allows it.
        </li>
        <li>
          <strong>Confirms, reschedules and cancels:</strong> so a change of plan becomes a moved
          appointment instead of a silent no show.
        </li>
        <li>
          <strong>Answers common questions:</strong> opening hours, whether you see children,
          which insurance questions staff need to verify, and what a first visit involves.
        </li>
        <li>
          <strong>Works the recall list:</strong> polite outbound messages or calls to patients
          overdue for hygiene, with a direct booking option.
        </li>
        <li>
          <strong>Summarises every call:</strong> who called, what they need and what was booked,
          sent to the front desk so nothing lives only in a voicemail box.
        </li>
      </ul>

      <h2>When should the AI answer, and when should staff?</h2>
      <p>
        Most practices start with overflow and after hours only. Your team answers first during
        opening hours, and the AI picks up when every line is busy, at lunch and after closing.
        That keeps the human feel your regular patients expect while removing the missed call
        problem. Practices with several locations often add location routing, so each office
        keeps its own hours, providers and booking rules inside one consistent system.
      </p>
      <p>
        Whatever the setting, define the handoff rules before launch. Pain, swelling, trauma,
        bleeding, medication questions and anything clinical go to staff or your on call process
        immediately. The AI should never give clinical advice, quote treatment outcomes or guess
        at insurance coverage. It can collect the question accurately and promise a callback time
        your team can keep.
      </p>

      <h2>What must be connected for booking to work?</h2>
      <p>
        Booking is only real if the system can see and write to your schedule. Ask every vendor
        the same questions about Dentrix, Eaglesoft, Open Dental or whichever practice management
        system you run. Can it read live availability by provider and appointment type? Can it
        book, move and cancel, or only take a message? How are new patients created, and how are
        duplicates avoided? What happens when the integration is down?
      </p>
      <p>
        If direct booking is not available, a well designed callback workflow still beats
        voicemail. The AI captures name, number, reason for calling, preferred times and urgency,
        then texts the caller a confirmation and puts the request in a queue your desk works
        first thing. Pair it with{' '}
        <Link to="/blog/dental-appointment-reminder-automation">
          dental appointment reminder automation
        </Link>{' '}
        so confirmed appointments stay confirmed.
      </p>

      <h2>What privacy checks should a dental practice run?</h2>
      <ul>
        <li>
          <strong>Business Associate Agreement:</strong> any vendor handling patient information
          should sign a BAA, in writing, before go live.
        </li>
        <li>
          <strong>Minimal data:</strong> collect only what booking needs, keep clinical detail
          out of texts and call summaries where possible.
        </li>
        <li>
          <strong>Access control and logs:</strong> role based access, audit logs and a clear
          answer on where recordings and transcripts are stored and for how long.
        </li>
        <li>
          <strong>Consent:</strong> text follow ups need patient opt in and a working opt out.
        </li>
        <li>
          <strong>Human escape route:</strong> any caller can reach a person, with no phone tree
          traps.
        </li>
      </ul>
      <p>
        This is general information, not legal advice. Confirm the details with your compliance
        lead, and never accept a vague privacy claim in place of documents.
      </p>

      <h2>How much does a dental AI receptionist cost?</h2>
      <p>
        Pricing models vary more than prices. Dental specific platforms usually charge a monthly
        subscription, sometimes by location or call volume. Done for you setups add a build fee
        for call flows, schedule integration and testing. The honest comparison is against your
        own numbers: how many calls you miss each week, what a new patient is worth to your
        practice, and whether overflow cover lets you delay an extra front desk hire. Ask each
        vendor for current pricing in writing, including per minute or per call charges in your
        busiest month, because that is when the bill and the value both peak.
      </p>

      <h2>How do you set one up without annoying patients?</h2>
      <ol>
        <li>Count missed calls for two weeks, by hour, so you know where cover is needed.</li>
        <li>Write the top twenty questions callers actually ask, with approved answers.</li>
        <li>Define appointment types, durations, provider rules and new patient intake fields.</li>
        <li>Set escalation rules for pain, emergencies and clinical questions.</li>
        <li>Test with staff playing difficult callers, then launch on overflow only.</li>
        <li>Review call summaries weekly for the first month and tighten the script.</li>
      </ol>
      <p>
        Measure missed calls, after hours bookings, confirmation rate, recall appointments booked
        and front desk hours saved. If those numbers do not move, the problem is usually booking
        rules or script quality, not the idea itself.
      </p>

      <h2>How Blyskode helps dental practices</h2>
      <p>
        Blyskode builds AI receptionist, reminder, recall and waitlist workflows around the
        practice system you already use, as part of our{' '}
        <Link to="/services/ai-automation">AI automation services</Link>. Where a standard dental
        platform fits, we set it up properly. Where your locations, rules or integrations need
        custom logic, we build it as{' '}
        <Link to="/services/custom-software-development">custom software</Link> with weekly
        demos, a scoped estimate in one business day and 100 percent code ownership. Email{' '}
        <a href="mailto:info@blyskode.com">info@blyskode.com</a> or{' '}
        <Link to="/contact">tell us where your phones leak</Link> and we will map the first
        workflow.
      </p>
      <p>
        <strong>Sources:</strong> 2026 dental AI receptionist, front desk automation and patient
        communication guides and vendor pages, reviewed December 2026. Vendor figures are
        research context, not Blyskode results.
      </p>
    </>
  )
}
