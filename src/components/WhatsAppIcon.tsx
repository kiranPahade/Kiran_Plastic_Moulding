type WhatsAppIconProps = {
  className?: string;
};

export function WhatsAppIcon({ className = 'h-5 w-5' }: WhatsAppIconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M20.52 3.48A11.85 11.85 0 0 0 1.9 17.76L.5 23.5l5.88-1.54A11.85 11.85 0 0 0 20.52 3.48Z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.14 6.95c-.28-.62-.58-.63-.85-.64h-.73c-.25 0-.66.09-1.01.47-.35.38-1.33 1.3-1.33 3.17s1.36 3.67 1.55 3.92c.19.25 2.63 4.22 6.5 5.74 3.22 1.27 3.88 1.02 4.57.96.7-.07 2.24-.92 2.56-1.81.32-.89.32-1.65.22-1.81-.09-.16-.35-.25-.73-.44-.38-.19-2.24-1.11-2.59-1.24-.35-.13-.6-.19-.85.19-.25.38-.98 1.24-1.2 1.49-.22.25-.44.29-.82.1-.38-.19-1.6-.59-3.05-1.89-1.13-1.01-1.89-2.27-2.11-2.65-.22-.38-.02-.58.17-.77.17-.17.38-.44.57-.66.19-.22.25-.38.38-.63.13-.25.06-.47-.03-.66-.09-.19-.82-2.03-1.15-2.77Z"
        fill="currentColor"
      />
    </svg>
  );
}
