function Logo() {
  return (
    <div className="flex items-center gap-2">
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="18" cy="18" r="16" fill="#1ABC9C" opacity="0.2"/>
        <path
          d="M12 18L16 22L24 14"
          stroke="#1ABC9C"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x="9"
          y="9"
          width="18"
          height="18"
          rx="2"
          stroke="#2C3E50"
          strokeWidth="2"
        />
      </svg>
      <span className="text-2xl font-bold text-darkblue font-montserrat">
        Planify
      </span>
    </div>
  );
}

export default Logo;
