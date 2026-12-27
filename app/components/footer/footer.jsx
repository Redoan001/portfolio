import { Text } from '~/components/text';
import { classes } from '~/utils/style';
import styles from './footer.module.css';

export const Footer = ({ className }) => (
  <footer className={classes(styles.footer, className)}>
    <Text size="s" align="center">
      © 2026 MD Redoan | All rights reserved
    </Text>
  </footer>
);
