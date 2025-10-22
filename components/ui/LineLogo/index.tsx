import clsx from 'clsx';
import styles from './index.module.css';

interface Props {
    lineNumber: number;
}

export default function LineLogo({ lineNumber }: Props) {
    return (
        <span className={clsx(styles.lineLogo, styles[`line${lineNumber}`])}>
            {lineNumber}
        </span>
    );
}
