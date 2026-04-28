import React from "react";
import { styled } from "@mui/material/styles";

const StyledYoutubeIcon = styled("div")(({ theme }) => ({
  cursor: "pointer",
  transition: "all 0.3s ease-in-out",
  "&:hover": {
    transform: "scale(1.1) translateY(-2px)",
    "& svg": {
      "& rect[fill='#030014']": {
        fill: theme.palette.primary.main,
      },
      "& path": {
        fill: theme.palette.text.primary,
      },
    },
  },
}));

const YoutubeIcon = ({ width = 42, height = 42 }) => {
  return (
    <StyledYoutubeIcon>
      <svg
        width={width}
        height={height}
        viewBox="0 0 42 42"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="0.5" y="0.5" width="41" height="41" rx="20.5" fill="#030014" />
        <rect
          x="0.5"
          y="0.5"
          width="41"
          height="41"
          rx="20.5"
          stroke="url(#paint0_linear_38_285)"
        />
        <g clipPath="url(#clip0_38_285)">
          <g clipPath="url(#clip1_38_285)">
            <path
              d="M31.2725 16.7126C31.2725 16.7126 31.0713 15.2688 30.4412 14.6388C29.645 13.7988 28.7525 13.7988 28.3412 13.7463C25.41 13.5363 21 13.5626 21 13.5626C21 13.5626 16.6075 13.5363 13.6762 13.7463C13.2738 13.7988 12.3813 13.7988 11.585 14.6388C10.955 15.2688 10.745 16.7126 10.745 16.7126C10.745 16.7126 10.535 18.4188 10.5 20.1076V21.8751C10.535 23.5726 10.745 25.2613 10.745 25.2613C10.745 25.2613 10.955 26.7051 11.585 27.3438C12.3813 28.1751 13.4225 28.1488 13.895 28.2363C15.54 28.3938 20.8162 28.4288 21 28.4288C21 28.4288 25.4187 28.4376 28.35 28.2276C28.7525 28.1751 29.645 28.1751 30.4412 27.3351C31.0713 26.7051 31.2812 25.2613 31.2812 25.2613C31.2812 25.2613 31.4912 23.5638 31.5 21.8751V20.1076C31.4825 18.4188 31.2725 16.7126 31.2725 16.7126ZM18.8737 24.0626V17.9288L24.5 21.1138L18.8737 24.0626Z"
              fill="#888D93"
            />
          </g>
        </g>
        <defs>
          <linearGradient
            id="paint0_linear_38_285"
            x1="21"
            y1="0"
            x2="21"
            y2="42"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="white" stopOpacity="0.5" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <clipPath id="clip0_38_285">
            <rect
              width="21"
              height="21"
              fill="white"
              transform="translate(10.5 10.5)"
            />
          </clipPath>
          <clipPath id="clip1_38_285">
            <rect
              width="21"
              height="21"
              fill="white"
              transform="translate(10.5 10.5)"
            />
          </clipPath>
        </defs>
      </svg>
    </StyledYoutubeIcon>
  );
};

export default YoutubeIcon;
