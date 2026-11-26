export default function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      width="22"
      height="8"
      viewBox="0 0 22 8"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M0 4h20M16.5 0.5 20.5 4l-4 3.5" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
