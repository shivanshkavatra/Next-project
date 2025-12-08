import React from "react";
import { SvgIcon, SvgIconProps, Typography } from "@mui/material";


export const FilterIcon = (props: SvgIconProps) => (
  <SvgIcon {...props} viewBox="0 0 16 16">
    <path
      d="M14.6667 2H1.33333L6.66667 8.30667V12.6667L9.33333 14V8.30667L14.6667 2Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </SvgIcon>
);

export const DropdownIcon = (props: SvgIconProps) => (
  <SvgIcon {...props} viewBox="0 0 16 16">
    <path
      d="M4 6L8 10L12 6"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </SvgIcon>
);

export const SearchIconCustom = (props: SvgIconProps) => (
  <SvgIcon {...props} viewBox="0 0 16 16">
    <path
      d="M7.33333 12.6667C10.2789 12.6667 12.6667 10.2789 12.6667 7.33333C12.6667 4.38781 10.2789 2 7.33333 2C4.38781 2 2 4.38781 2 7.33333C2 10.2789 4.38781 12.6667 7.33333 12.6667Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    <path
      d="M14 14L11.1 11.1"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </SvgIcon>
);


export const BoxIcon = (props: SvgIconProps) => (
  <SvgIcon
    {...props}
    viewBox="0 0 23 23"
    sx={{ width: 32, height: 32, ...props.sx }}
  >
    <path
      d="M18.7596 6.47785C18.7596 6.98185 18.489 7.43919 18.0596 7.67252L16.4356 8.54985L15.0543 9.28719L12.189 10.8365C11.881 11.0045 11.545 11.0885 11.1996 11.0885C10.8543 11.0885 10.5183 11.0045 10.2103 10.8365L4.33965 7.67252C3.91032 7.43919 3.63965 6.98185 3.63965 6.47785C3.63965 5.97385 3.91032 5.51652 4.33965 5.28319L6.17831 4.29385L7.64365 3.50052L10.2103 2.11919C10.8263 1.78319 11.573 1.78319 12.189 2.11919L18.0596 5.28319C18.489 5.51652 18.7596 5.97385 18.7596 6.47785Z"
      fill="#0F5BF0"
    />
    <path
      d="M9.2402 11.9367L3.7802 9.21135C3.3602 8.99668 2.87487 9.02468 2.47353 9.26735C2.0722 9.51002 1.83887 9.93935 1.83887 10.406V15.5673C1.83887 16.4633 2.33353 17.266 3.1362 17.6673L8.5962 20.3927C8.78287 20.486 8.9882 20.5327 9.19353 20.5327C9.4362 20.5327 9.67887 20.4673 9.89353 20.3273C10.2949 20.0847 10.5282 19.6553 10.5282 19.1887V14.0273C10.5375 13.1407 10.0429 12.338 9.2402 11.9367Z"
      fill="#0F5BF0"
    />
    <path
      d="M20.561 10.4053V15.5666C20.561 16.4533 20.0663 17.256 19.2636 17.6573L13.8036 20.392C13.617 20.4853 13.4116 20.532 13.2063 20.532C12.9636 20.532 12.721 20.4666 12.497 20.3266C12.105 20.084 11.8623 19.6546 11.8623 19.188V14.036C11.8623 13.14 12.357 12.3373 13.1596 11.936L15.1663 10.9373L16.5663 10.2373L18.6196 9.21062C19.0396 8.99595 19.525 9.01462 19.9263 9.26662C20.3183 9.50929 20.561 9.93862 20.561 10.4053Z"
      fill="#0F5BF0"
    />
    <path
      d="M16.436 8.54933L15.0547 9.28667L6.17871 4.29333L7.64404 3.5L16.212 8.33467C16.3054 8.39067 16.38 8.46533 16.436 8.54933Z"
      fill="#8AA7C6"
    />
    <path
      d="M16.567 10.2383V12.3569C16.567 12.7396 16.2497 13.0569 15.867 13.0569C15.4843 13.0569 15.167 12.7396 15.167 12.3569V10.9383L16.567 10.2383Z"
      fill="#8AA7C6"
    />
  </SvgIcon>
);

export const PeopleIcon = (props: SvgIconProps) => (
  <SvgIcon
    {...props}
    viewBox="0 0 23 23"
    sx={{ width: 32, height: 32, ...props.sx }}
  >
    <path
      d="M8.39915 1.86719C5.95382 1.86719 3.96582 3.85519 3.96582 6.30052C3.96582 8.69919 5.84182 10.6405 8.28715 10.7245C8.36182 10.7152 8.43649 10.7152 8.49249 10.7245C8.51115 10.7245 8.52049 10.7245 8.53915 10.7245C8.54849 10.7245 8.54849 10.7245 8.55782 10.7245C10.9472 10.6405 12.8232 8.69919 12.8325 6.30052C12.8325 3.85519 10.8445 1.86719 8.39915 1.86719Z"
      fill="#0F5BF0"
    />
    <path
      d="M13.1411 13.2082C10.5371 11.4722 6.29043 11.4722 3.66777 13.2082C2.48243 14.0016 1.8291 15.0749 1.8291 16.2229C1.8291 17.3709 2.48243 18.4349 3.65843 19.2189C4.9651 20.0962 6.68243 20.5349 8.39977 20.5349C10.1171 20.5349 11.8344 20.0962 13.1411 19.2189C14.3171 18.4256 14.9704 17.3616 14.9704 16.2043C14.9611 15.0563 14.3171 13.9922 13.1411 13.2082Z"
      fill="#0F5BF0"
    />
    <path
      d="M18.6569 6.85362C18.8063 8.66429 17.5183 10.251 15.7356 10.4656C15.7263 10.4656 15.7263 10.4656 15.7169 10.4656H15.6889C15.6329 10.4656 15.5769 10.4656 15.5303 10.4843C14.6249 10.531 13.7943 10.2416 13.1689 9.70962C14.1303 8.85096 14.6809 7.56296 14.5689 6.16296C14.5036 5.40696 14.2423 4.71629 13.8503 4.12829C14.2049 3.95096 14.6156 3.83896 15.0356 3.80162C16.8649 3.64296 18.4983 5.00562 18.6569 6.85362Z"
      fill="#0F5BF0"
    />
    <path
      d="M20.5233 15.4857C20.4486 16.391 19.87 17.175 18.8993 17.707C17.966 18.2203 16.79 18.463 15.6233 18.435C16.2953 17.8283 16.6873 17.0723 16.762 16.2697C16.8553 15.1123 16.3046 14.0017 15.2033 13.115C14.578 12.6203 13.85 12.2283 13.0566 11.939C15.1193 11.3417 17.714 11.743 19.31 13.031C20.1686 13.7217 20.6073 14.5897 20.5233 15.4857Z"
      fill="#0F5BF0"
    />
  </SvgIcon>
);

export const ImportIcon = (props: SvgIconProps) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M10.96 5.93359C13.36 6.14026 14.34 7.37359 14.34 10.0736V10.1603C14.34 13.1403 13.1467 14.3336 10.1667 14.3336H5.82665C2.84665 14.3336 1.65332 13.1403 1.65332 10.1603V10.0736C1.65332 7.39359 2.61999 6.16026 4.97999 5.94026"
      stroke="#F3F6F9"
      stroke-width="1.2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M8 1.33203V9.9187"
      stroke="#F3F6F9"
      stroke-width="1.2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M10.2333 8.43359L7.99994 10.6669L5.7666 8.43359"
      stroke="#F3F6F9"
      stroke-width="1.2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);

export const GraphIcon = (props: SvgIconProps) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ marginTop: "6px" }}
  >
    <path
      d="M12.8395 12.5987V4.73203C12.8395 3.73203 12.4129 3.33203 11.3529 3.33203H10.6595C9.59952 3.33203 9.17285 3.73203 9.17285 4.73203V12.5987"
      stroke="#01458E"
      stroke-width="1.2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M3.50684 12.6013V8.06797C3.50684 7.06797 3.9335 6.66797 4.9935 6.66797H5.68684C6.74684 6.66797 7.1735 7.06797 7.1735 8.06797V12.6013"
      stroke="#01458E"
      stroke-width="1.2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M1.33301 12.668H14.6663"
      stroke="#01458E"
      stroke-width="1.2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);

export const GraphYAxisIcon = (props: SvgIconProps) => (
  <svg
    width="16"
    height="39"
    viewBox="0 0 16 39"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ transform: "rotate(90deg)" }}
  >
    <rect x="0.5" y="0.5" width="15" height="38" rx="4.5" fill="#FCFDFD" />
    <rect x="0.5" y="0.5" width="15" height="38" rx="4.5" stroke="#D5D7D9" />
    <line
      x1="8.6"
      y1="10"
      x2="8.6"
      y2="29"
      stroke="#949DA7"
      stroke-width="1.2"
    />
  </svg>
);

export const GraphLegendIcon = (props: SvgIconProps) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M11.6854 9.00141C11.6854 10.4864 10.4854 11.6864 9.00043 11.6864C7.51543 11.6864 6.31543 10.4864 6.31543 9.00141C6.31543 7.51641 7.51543 6.31641 9.00043 6.31641C10.4854 6.31641 11.6854 7.51641 11.6854 9.00141Z"
      stroke={props.color}
      stroke-width="1.2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M8.99988 15.2016C11.6474 15.2016 14.1149 13.6416 15.8324 10.9416C16.5074 9.88406 16.5074 8.10656 15.8324 7.04906C14.1149 4.34906 11.6474 2.78906 8.99988 2.78906C6.35238 2.78906 3.88488 4.34906 2.16738 7.04906C1.49238 8.10656 1.49238 9.88406 2.16738 10.9416C3.88488 13.6416 6.35238 15.2016 8.99988 15.2016Z"
      stroke={props.color}
      stroke-width="1.2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);


export function CustomizedLabel(props: any) {
    const { x, y, value } = props;
    return (
      <>
        <GraphYAxisIcon />
        <Typography
          sx={{
            color: "#949DA7",
            fontWeight: 400,
            fontSize: "12px",
            whiteSpace: "nowrap",
          }}
        >
          BO Value in Lakh
        </Typography>
      </>
    );
}


export function CalendarIcon(props: SvgIconProps) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5.33301 1.33203V3.33203"
        stroke="#01458E"
        stroke-width="1.2"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M10.667 1.33203V3.33203"
        stroke="#01458E"
        stroke-width="1.2"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M2.33301 6.05859H13.6663"
        stroke="#01458E"
        stroke-width="1.2"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M14 5.66536V11.332C14 13.332 13 14.6654 10.6667 14.6654H5.33333C3 14.6654 2 13.332 2 11.332V5.66536C2 3.66536 3 2.33203 5.33333 2.33203H10.6667C13 2.33203 14 3.66536 14 5.66536Z"
        stroke="#01458E"
        stroke-width="1.2"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M10.4635 9.13411H10.4694"
        stroke="#01458E"
        stroke-width="1.2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M10.4635 11.1341H10.4694"
        stroke="#01458E"
        stroke-width="1.2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M7.99666 9.13411H8.00265"
        stroke="#01458E"
        stroke-width="1.2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M7.99666 11.1341H8.00265"
        stroke="#01458E"
        stroke-width="1.2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M5.52987 9.13411H5.53585"
        stroke="#01458E"
        stroke-width="1.2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M5.52987 11.1341H5.53585"
        stroke="#01458E"
        stroke-width="1.2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
}
