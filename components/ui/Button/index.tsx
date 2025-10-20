import clsx from 'clsx';

type ButtonVariant = 'default' | 'primary' | 'secondary' | 'danger';

interface Props {
    title: string;
    type?: 'button' | 'submit' | 'reset';
    variant?: ButtonVariant;
    loading?: boolean;
    disabled?: boolean;
    onClick?: () => void;
}

export default function Button({
    title,
    type = 'button',
    variant = 'default',
    loading,
    disabled,
    onClick,
}: Props) {
    const isDisabled = disabled || loading;

    const baseClasses =
        'px-4 py-2 rounded font-medium transition duration-200 cursor-pointer';
    const variants: Record<ButtonVariant, string> = {
        default:
            'border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 cursor-pointer hover:bg-gray-200',
        primary: 'bg-blue-600 text-white hover:bg-blue-700',
        secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300',
        danger: 'bg-red-600 text-white hover:bg-red-700',
    };

    const disabledClasses = 'opacity-50 cursor-not-allowed';

    return (
        <button
            type={type}
            className={clsx(
                baseClasses,
                variants[variant],
                isDisabled && disabledClasses,
            )}
            disabled={isDisabled}
            onClick={onClick}
        >
            {loading ? (
                <span className="flex items-center gap-2">Chargement...</span>
            ) : (
                title
            )}
        </button>
    );
}
