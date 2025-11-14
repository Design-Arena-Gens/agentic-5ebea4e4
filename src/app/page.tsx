import styles from "./page.module.css";

const stats = [
  {
    value: "80 km/h",
    label: "Kki raftaar se jungle ki hifazat karte hue daudta hiran",
  },
  {
    value: "Subah ki roshni",
    label: "Narm dhund me bheegti ghaas, phool aur fal se bhara bhojan",
  },
  {
    value: "Beej mitrata",
    label: "Har chhalang par sharir se chipke beej naye van ka vaada karte hain",
  },
];

const storySegments = [
  {
    title: "Prabhat ka safed sona",
    description:
      "Jungle ke ghane chhat se mod kar aati komal roshni jab zameen par padti hai, tab hiran ki chakachaund badan par halki dhund si baith jati hai. Us pal me poora van ek nayi saans leta hai.",
  },
  {
    title: "Zindagi ka soorajmukhi",
    description:
      "Ghaas, patte, phool aur fal ki khushbu mein dooba hiran apne naram othon se har kache, har singhare ko chun kar khane lagta hai. Har niwala jungle ki urja ko phir se janm deta hai.",
  },
  {
    title: "Chhipke hue sandeshvahak",
    description:
      "Roshan subah ki daud ke dauran jangli bel aur ghane jhadiyon ke bej hiran ki khall se chipak jate hain. Sharir ke halke jhatkon se ve beej alag hokar zameen ki garam godh me girte jate hain.",
  },
  {
    title: "Zameen se uplot kar akash tak",
    description:
      "Beej jab mitti ki godh me baste hain to kuch hi dino me naye paudhe jungle ki rekha ko thoda aur aage dhakel dete hain. Hiran ki ek daud nayi sichayi, naya saans bankar laut aati hai.",
  },
];

const growthSteps = [
  {
    heading: "Daud ka pehla resha",
    copy: "Teez raftaar se daudta hiran ghaas ke beech se guzarta hai aur apne singh ke saath hawa ko chhir deta hai.",
  },
  {
    heading: "Beej ka safar",
    copy: "Sharir ki garmi aur paseene se chipke beej, uski har harkat ke sath dhiraj se alag hote hue nayi jagah dhundte hain.",
  },
  {
    heading: "Nayi jaibik rekha",
    copy: "Girkar mitti me samae beej ko subah ki nami, dhup aur mitti ki sugandh paakar jald hi tarkari se bhare paudhon me badal jate hain.",
  },
  {
    heading: "Vistar ka naya daur",
    copy: "Har naya paudha anya jeev jantuon ke liye aahar aur aashraya ban kar jungle ka daayra aage badhata hai.",
  },
];

const swimHighlights = [
  "Pani me uske khure chhalang lagate hain to beej dharo ke kinare aaram se jam jate hain.",
  "Tairte hue sharir par chipke beej anya kinare ki mitti tak pahunchte hain.",
  "Nadi ke par aisa prati din hota hai, jis se jungle ki seema nayi rekha banati rehti hai.",
];

export default function Home() {
  return (
    <div className={styles.wrapper}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.kicker}>Jungle Memoir</p>
          <h1 className={styles.heroTitle}>
            80 km/h ki raftaar, subah ki naram roshni aur hiran ka van-vistar
          </h1>
          <p className={styles.heroLead}>
            Hiren jab prabhat ki halki roshni me jungle ki ghaas par khure
            tikata hai, tab har daud beejon ko nayi zameen dikhati hai. Yeh ek
            aisi jeevit dastan hai jahan tezi, bhojan aur prakriti ka
            sahyog jungle ke daayre ko din-b-din badha raha hai.
          </p>
        </div>
        <div className={styles.stats}>
          {stats.map((stat) => (
            <article className={styles.statCard} key={stat.value}>
              <span className={styles.statValue}>{stat.value}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.storyBoard}>
        <p className={styles.storyIntro}>
          Roshni ke pahle reshe jab pedon ki chhavn se phisal kar maidan par
          aate hain, tab hiran apne din ki shuruaat karta hai. Uski daud sirf
          suraksha nahi, ek prakritik kanoon hai—jahan har harkat se beej
          alag hote hain aur jungle ka agla adhyaay likha jata hai.
        </p>
        <div className={styles.storyGrid}>
          {storySegments.map((segment, index) => (
            <article className={styles.storyCard} key={segment.title}>
              <span className={styles.storyNumber}>
                Katha {String(index + 1).padStart(2, "0")}
              </span>
              <h2 className={styles.storyTitle}>{segment.title}</h2>
              <p>{segment.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.seedCycle}>
        <div className={styles.seedHeader}>
          <h2>Beejon ka naya jagrit path</h2>
          <p>
            Hiran ki har daud ek aisi rekha kheenchti hai jahan se nayi hariyali
            ubhar kar jungle ka seema badhati hai. Yeh sirf beej girne ki kahani
            nahi, balki naye jeevan ke janm ki lagataar prakriya hai.
          </p>
        </div>
        <div className={styles.seedContent}>
          <ul className={styles.timeline}>
            {growthSteps.map((step, index) => (
              <li
                className={styles.timelineItem}
                key={step.heading}
                data-step={`Step ${index + 1}`}
              >
                <h3>{step.heading}</h3>
                <p>{step.copy}</p>
              </li>
            ))}
          </ul>
          <div className={styles.seedCanvas}>
            <div className={styles.expansionRing} />
            <div className={styles.expansionRing} />
            <div className={styles.expansionRing} />
            <div className={styles.seedNode}>
              Beej
              <br />
              se
              <br />
              Van
            </div>
          </div>
        </div>
      </section>

      <section className={styles.swimSection}>
        <article className={styles.swimCard}>
          <h2>Jab hiran pani ko bhi apna sahyogi banata hai</h2>
          <p>
            Paani me taira kar kinare badalne ki hiran ki kala se beej sirf ek
            jagah tak simit nahi rehte. Dharon ke paar pahunchkar ve van ke
            nirmata ban jate hain.
          </p>
          <ul>
            {swimHighlights.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </article>
        <div className={styles.waterViz}>
          <div className={styles.swimNote}>
            "Har tairti rekha ke saath jungle ka naksha thoda aur fail jata
            hai."
          </div>
          <div className={styles.wave} />
          <div className={styles.wave} />
          <div className={styles.wave} />
        </div>
      </section>

      <section className={styles.closing}>
        <h3>Jungle ka astitva hiran ki saans me basa hai</h3>
        <p>
          Ye kahani ek ajeeb sa bandhan hai—hiran ki raftaar, uska bhojan aur
          uske sharir se chipke beej, sab milkar jungle ko har subah naya roop
          dete hain. Isi tarah prakriti har din apne ko naya janm deti rehti
          hai.
        </p>
      </section>
    </div>
  );
}
