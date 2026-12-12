interface LogoMarkProps {
  className?: string;
}

export function LogoMark({className = 'w-6 h-6'}: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M14 2.5C14 2.5 5.5 11.7 5.5 17.5C5.5 22.1944 9.30558 26 14 26C18.6944 26 22.5 22.1944 22.5 17.5C22.5 11.7 14 2.5 14 2.5Z"
        fill="#16A6B6"
      />
      <path
        d="M10.2 17.2C10.2 19.6 11.8 21.4 13.8 21.8"
        stroke="#FFFFFF"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}
