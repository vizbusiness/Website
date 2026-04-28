import React from "react";
import { styled } from "@mui/material/styles";

const StyledTwitterIcon = styled("div")(({ theme }) => ({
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

const TwitterIcon = ({ width = 42, height = 42 }) => {
  return (
    <StyledTwitterIcon>
      {/* <svg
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
          stroke="url(#paint0_linear_38_270)"
        />
        <g clipPath="url(#clip0_38_270)">
          <g clipPath="url(#clip1_38_270)">
            <path
              d="M17.0625 29.5751C25.025 29.5751 29.3125 23.0126 29.3125 17.3251C29.3125 17.1501 29.3125 16.9751 29.3125 16.8001C30.1875 16.1876 30.8875 15.4001 31.5 14.6126C30.7125 14.9626 29.925 15.2251 29.05 15.3126C29.925 14.7876 30.625 13.9126 30.975 12.9501C30.1 13.4751 29.225 13.8251 28.2625 14.0001C27.475 13.1251 26.3375 12.6001 25.1125 12.6001C22.75 12.6001 20.825 14.5251 20.825 16.8876C20.825 17.2376 20.825 17.5876 20.9125 17.8501C17.2375 17.5876 14.0875 15.8376 11.9875 13.2126C11.55 13.9126 11.375 14.6126 11.375 15.4001C11.375 16.8876 12.1625 18.2001 13.3 18.9876C12.6 18.9876 11.9 18.8126 11.375 18.4626C11.375 18.4626 11.375 18.4626 11.375 18.5501C11.375 20.6501 12.8625 22.4001 14.875 22.7501C14.525 22.8376 14.175 22.9251 13.7375 22.9251C13.475 22.9251 13.2125 22.9251 12.95 22.8376C13.475 24.5876 15.05 25.8126 16.975 25.8126C15.4875 26.9501 13.65 27.6501 11.6375 27.6501C11.2875 27.6501 10.9375 27.6501 10.5875 27.5626C12.425 28.7876 14.7 29.5751 17.0625 29.5751Z"
              fill="#888D93"
            />
          </g>
        </g>
        <defs>
          <linearGradient
            id="paint0_linear_38_270"
            x1="21"
            y1="0"
            x2="21"
            y2="42"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="white" stopOpacity="0.5" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <clipPath id="clip0_38_270">
            <rect
              width="21"
              height="21"
              fill="white"
              transform="translate(10.5 10.5)"
            />
          </clipPath>
          <clipPath id="clip1_38_270">
            <rect
              width="21"
              height="21"
              fill="white"
              transform="translate(10.5 10.5)"
            />
          </clipPath>
        </defs>
      </svg> */}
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
          stroke="url(#paint0_linear_38_270)"
        />
        <g clipPath="url(#clip0_38_270)">
          <path
            d="M17.7335 13.125C17.8533 13.1251 17.9718 13.1497 18.0817 13.1974C18.1916 13.2451 18.2905 13.3149 18.3723 13.4024L18.4388 13.4829L22.1785 18.5824L27.3813 13.3814C27.5388 13.2244 27.7501 13.1333 27.9723 13.1266C28.1945 13.1198 28.4109 13.1978 28.5777 13.3448C28.7444 13.4919 28.8489 13.6969 28.87 13.9182C28.8911 14.1395 28.8272 14.3605 28.6912 14.5364L28.6185 14.6186L23.2259 20.0104L28.7052 27.4829C28.7959 27.6067 28.8525 27.7522 28.8692 27.9048C28.8859 28.0574 28.8621 28.2117 28.8003 28.3523C28.7385 28.4928 28.6409 28.6146 28.5171 28.7054C28.3934 28.7962 28.2479 28.8529 28.0953 28.8697L27.9999 28.875H24.2663C24.1465 28.8749 24.028 28.8503 23.9181 28.8026C23.8083 28.7549 23.7094 28.6851 23.6275 28.5976L23.561 28.5171L19.8195 23.4168L14.6185 28.6186C14.4611 28.7756 14.2498 28.8667 14.0276 28.8734C13.8054 28.8802 13.5889 28.8022 13.4222 28.6552C13.2554 28.5081 13.1509 28.3031 13.1298 28.0818C13.1087 27.8605 13.1727 27.6395 13.3087 27.4636L13.3813 27.3814L18.7722 21.9888L13.2947 14.5171C13.2039 14.3933 13.1474 14.2478 13.1307 14.0952C13.114 13.9426 13.1377 13.7883 13.1995 13.6477C13.2613 13.5072 13.359 13.3854 13.4827 13.2946C13.6065 13.2038 13.752 13.1471 13.9045 13.1303L13.9999 13.125H17.7335Z"
            fill="#888D93"
          />
        </g>
        <defs>
          <linearGradient
            id="paint0_linear_38_270"
            x1="21"
            y1="0"
            x2="21"
            y2="42"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="white" stopOpacity="0.5" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <clipPath id="clip0_38_270">
            <rect
              width="21"
              height="21"
              fill="white"
              transform="translate(10.5 10.5)"
            />
          </clipPath>
        </defs>
      </svg>
    </StyledTwitterIcon>
  );
};

export default TwitterIcon;
