import React from "react";
import { styled } from "@mui/material/styles";

const StyledLinkedInIcon = styled("div")(({ theme }) => ({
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

const LinkedInIcon = ({ width = 42, height = 42 }) => {
  return (
    <StyledLinkedInIcon>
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
          stroke="url(#paint0_linear_38_280)"
        />
        <g clipPath="url(#clip0_38_280)">
          <path
            d="M28.4375 12.25H13.5625C12.8625 12.25 12.25 12.8625 12.25 13.5625V28.4375C12.25 29.1375 12.8625 29.75 13.5625 29.75H28.4375C29.1375 29.75 29.75 29.1375 29.75 28.4375V13.5625C29.75 12.8625 29.1375 12.25 28.4375 12.25ZM17.5 27.125H14.875V18.8125H17.5V27.125ZM16.1875 17.675C15.3125 17.675 14.7 17.0625 14.7 16.1875C14.7 15.3125 15.4 14.7 16.1875 14.7C16.975 14.7 17.675 15.3125 17.675 16.1875C17.675 17.0625 16.975 17.675 16.1875 17.675ZM27.125 27.125H24.5V22.575C24.5 21.2625 23.8875 20.825 23.1875 20.825C22.4 20.825 21.6125 21.4375 21.6125 22.6625V27.125H18.9875V18.8125H21.525V19.95C21.7875 19.425 22.6625 18.55 24.0625 18.55C25.55 18.55 27.125 19.425 27.125 21.9625V27.125Z"
            fill="#888D93"
          />
        </g>
        <defs>
          <linearGradient
            id="paint0_linear_38_280"
            x1="21"
            y1="0"
            x2="21"
            y2="42"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="white" stopOpacity="0.5" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <clipPath id="clip0_38_280">
            <rect
              width="21"
              height="21"
              fill="white"
              transform="translate(10.5 10.5)"
            />
          </clipPath>
        </defs>
      </svg>
    </StyledLinkedInIcon>
  );
};

export default LinkedInIcon;
