import styles from "./Box.module.css";

export const Box = ({ children }) => {
  return <section className={styles.wrapper}>{children}</section>;
};
