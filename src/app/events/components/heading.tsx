"use client";
import styles from "./heading.module.css";
import Image from "next/image";
import img from "../../../assets/Events.jpg";
interface Props {
  title: string | undefined;
}
function Heading(props: Props) {
  console.log(props);

  return (
    <div>
      <div className="relative px-4">
        <Image
          className="h-64 w-full object-center object-cover"
          src={img}
          alt="events"
        />
        <div className={styles.overlay}></div>
        <div className={styles.text}>
          <h1 className="">{props.title}</h1>
        </div>
      </div>
    </div>
  );
}

export default Heading;
