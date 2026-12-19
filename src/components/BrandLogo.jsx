export default function BrandLogo({ className = '' }) {
  return (
    <span aria-hidden="true" className={`inline-block shrink-0 ${className}`}>
      <svg width="1000" height="1000" viewBox="0 0 1000 1000" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect width="1000" height="1000" className="fill-[#141414] dark:fill-[#F5F5F3]" />

        <g transform="translate(515, 515)">
          <text
            x="-115"
            y="0"
            textAnchor="middle"
            dominantBaseline="middle"
            fontFamily="'JetBrains Mono', 'Fira Code', 'SF Mono', Consolas, monospace"
            fontWeight="700"
            fontSize="250"
            letterSpacing="-12"
            className="fill-white dark:fill-[#141414]"
          >
            MA
          </text>
          <text
            x="85"
            y="-10"
            textAnchor="middle"
            dominantBaseline="middle"
            fontFamily="'JetBrains Mono', 'Fira Code', 'SF Mono', Consolas, monospace"
            fontWeight="700"
            fontSize="250"
            letterSpacing="-48"
            fill="#D95D39"
          >
            \\
          </text>
        </g>
      </svg>
    </span>
  );
}
