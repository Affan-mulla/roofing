export const InvertedCurve = ({ className, fill }: { className?: string; fill?: string }) => (
  <svg
    className={`absolute w-[30px] h-[30px] z-10 ${className}`}
    viewBox="0 0 30 30"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M30 0L30 30L29.9863 30C29.9192 18.8984 29.4531 12.7483 26.1807 8.24414C24.9471 6.54625 23.4538 5.05293 21.7559 3.81933C17.2517 0.54692 11.1016 0.0798578 0 0.0126953L0 0L30 0Z"
      fill={fill || "#fff"}
    />
  </svg>
);