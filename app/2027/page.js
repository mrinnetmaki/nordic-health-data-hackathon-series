import Link from 'next/link';

export const metadata = {
  title: 'Nordic Health Data Hackathons',
  description: 'A series of health data hackathons in the Nordics',
};

function HomeHeader() {
  return (
    <header className="nordics">
      <nav>
        <li className="home"><Link href="/2027">Home</Link></li>
        <li><Link href="/2027#background">Background</Link></li>
        <li><Link href="/2027#events">Events</Link></li>
        <li><Link href="/2027#organizers">Organizers</Link></li>
      </nav>
    </header>
  );
}

function Home() {
  return (
    <main className="nordics">
      <h1>Nordic Health Data <span className="emphasis">Hackathons</span></h1>
      <picture>
        <img
          className="banner"
          src={`${process.env.NEXT_PUBLIC_BASE_PATH}/health-data-hackathon-banner.png`}
          alt=""
        />
      </picture>
      <section id="background">
        <a href="#background"><h2>Back&shy;ground</h2></a>
        <p>
          Hackathons are a great way to spread information on what&apos;s possible with modern
          technologies, as well as to validate the state and implementability of a technical
          specification or capabilities of a platform.
        </p>
        <p>
          Nordic Innovation organized a <a
          href="https://www.nordicinnovation.org/nordichealthhackathons">series of health data
          hackathons</a> in 2019 and 2020. Stockholm University, Karolinska Institutet, supported
          by Health Data Sweden, organized the Nordic Hackathon in <a href="https://nordichackathon.blogs.dsv.su.se/"
          >2024-2025</a> and in <a href="https://nordichackathon2026.blogs.dsv.su.se/">2026</a>.
        </p>
        <p>
          Several partners have joined forces in 2025 to build on this tradition and organize a
          series of health data hackathons in the Nordics. The hackathons are organized quarterly,
          and in connection with relevant industry events.
        </p>
        <p>
          See the <Link href="/2026">past events of 2025 and 2026</Link>.
        </p>
      </section>
      <section id="events">
        <a href="#events"><h2>Sched&shy;ule</h2></a>
        <article id="finland">
          <a href="#finland"><h3>Finland, Self-reported Data Hackathon</h3></a>
          <p>
            The first hackathon event of the year is in Finland, focused on self-reported data.
          </p>
          <p>
            OpenEHR, assessments like EQ-5D-5L, and remote monitoring services have a strong role
            in this hackathon. There is also plenty of room for innovation around patient-provided
            information.
          </p>
          <p className="call-to-action">
            See the <a href="https://ultrahack.org/hackathons/self-reported-data-hackathon">event
            page</a> for detailed information!
          </p>
        </article>
        <article id="sweden">
          <a href="#sweden"><h3>Sweden, Vitalis</h3></a>
          <p>
            On second quarter the hackathon takes place in Gothenburg, Sweden, connected to the <a
            href="https://vitalis.nu/">Vitalis</a> conference.
          </p>
        </article>
        <article id="denmark">
          <a href="#denmark"><h3>Denmark, E-Health Observatory</h3></a>
          <p>
            On the third quarter, the plan is to go to Denmark again.
          </p>
          <p>
            The hackathon may again be organized in connection with the <a
            href="https://2026.e-sundhedsobservatoriet.dk/">Danish E-Health Observatory</a> event.
          </p>
        </article>
        <article id="norway">
          <a href="#norway"><h3>Norway, EHiN</h3></a>
          <p>
            On fourth quarter we'll return to Norway, where the series started in 2025. The
            hackathon will again be organised as a side event of the <a href="https://ehin.no/"
            >EHiN conference</a>.
          </p>
        </article>
      </section>
      <section id="organizers">
        <a href="#organizers"><h2>Organizers</h2></a>
        <p>The Nordic Health Data Hackathon series is organized by:</p>
        <ul>
          <li>
            <a href="https://hl7.dk/">
              <picture>
                <img src={`${process.env.NEXT_PUBLIC_BASE_PATH}/hl7-denmark.png`} alt="HL7 Denmark" />
              </picture>
            </a>
          </li>
          <li>
            <a href="https://www.hl7.fi/">
            <picture className="large">
              <img src={`${process.env.NEXT_PUBLIC_BASE_PATH}/hl7-finland.svg`} alt="HL7 Finland" />
            </picture>
          </a>
          </li>
          <li>
            <a href="https://www.hl7.no/">
            <picture>
              <img src={`${process.env.NEXT_PUBLIC_BASE_PATH}/hl7-norway.png`} alt="HL7 Norway" />
            </picture>
          </a>
          </li>
          <li>
            <a href="https://hl7.se/">
            <picture>
              <img src={`${process.env.NEXT_PUBLIC_BASE_PATH}/hl7-sweden.png`} alt="HL7 Sweden" />
            </picture>
          </a>
          </li>
        </ul>
        <p>
          and made possible by dozens of volunteers!
        </p>
      </section>
    </main>
  );
}

export default function HomePage() {
  return (
    <>
      <HomeHeader />
      <Home />
    </>
  );
}
