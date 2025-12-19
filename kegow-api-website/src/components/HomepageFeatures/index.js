import clsx from "clsx";
import Heading from "@theme/Heading";
import styles from "./styles.module.css";

const FeatureList = [
  {
    title: "Phone Number Verification",
    Svg: require("@site/static/img/undraw_confirmed.svg").default,
    description: (
      <>
          verify phone number and validate One time Password for creating wallet. 
      </>
    ),
  },
  {
    title: "Wallet Creation",
    Svg: require("@site/static/img/undraw_wallet.svg").default,
    description: (
      <>Create a digital wallet to store money, send and receive payments.</>
    ),
  },
  {
    title: "Online Transactions",
    Svg: require("@site/static/img/undraw_online_transactions.svg").default,
    description: (
      <>
        View, confirm, and manage business transactions with a request.
      </>
    ),
  },
];

function Feature({ Svg, title, description }) {
  return (
    <div className={clsx("col col--4")}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
