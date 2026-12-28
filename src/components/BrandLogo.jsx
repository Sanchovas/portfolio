export default function BrandLogo({ className = '' }) {
  return (
    <span aria-hidden="true" className={`inline-block shrink-0 ${className}`}>
      <svg
        width="480"
        height="200"
        viewBox="260 400 480 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        focusable="false"
        className="block h-full w-auto"
      >
        <g transform="translate(-9.5, 14.5)">
          <path
            d="M279 576L288 418H323L349 496L375 418H410L419 576H393L387 464L359 544H339L311 464L305 576H279Z"
            className="fill-current"
          />
          <path
            d="M417 576L464 418H502L549 576H520L510 541H456L446 576H417ZM463 517H503L483 446L463 517Z"
            className="fill-current"
          />
          <path d="M535 395H566L650 576H619L535 395Z" className="fill-accent-fixed" />
          <path d="M625 395H656L740 576H709L625 395Z" className="fill-accent-fixed" />
        </g>
      </svg>
    </span>
  );
}
