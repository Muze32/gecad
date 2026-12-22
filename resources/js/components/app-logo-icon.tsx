export default function AppLogoIcon({
    className = "",
    ...props
}: React.ImgHTMLAttributes<HTMLImageElement>) {
    return (
        <img
            src="/images/gecad-logo.png"
            alt="Logo GECAD"
            {...props}
            className={`object-contain ${className}`}
        />
    );
}