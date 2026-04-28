import React from "react";
import {
  Box,
  Container,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Grid,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

const FAQSection = () => {
  const faqs = [
    {
      question: "How secure is my investment?",
      answer:
        "Your investment is safeguarded through a blockchain-backed system that ensures complete transparency and traceability. Each farm and livestock unit is fully verified, insured, and monitored with regular audits. This minimizes risk while ensuring your capital is deployed responsibly.",
    },
    {
      question: "When do I start earning returns?",
      answer:
        "Returns typically begin once the farming or livestock cycle reaches its first maturity stage—usually within 6 to 12 months depending on the project. Some projects generate periodic cash flows, while others deliver lump-sum returns at maturity. You’ll see estimated timelines before you invest.",
    },
    {
      question: "What makes this different from traditional investments?",
      answer:
        "Unlike stocks or mutual funds, your money is directly linked to real, productive farm and livestock assets. This gives you tangible asset-backed security with the added benefit of supporting farmers, sustainable agriculture, and food security—while still earning competitive ROI (12–30% p.a.).",
    },
    {
      question: "What is the minimum investment amount?",
      answer:
        "We’ve kept entry easy and inclusive. You can start investing with as little as $100 (approx. ₹8,000), making it accessible for both first-time investors and experienced portfolio managers looking for diversification.",
    },
    {
      question: "Can I withdraw my money anytime?",
      answer:
        "As these are asset-backed projects with fixed cycles, early withdrawals are limited. However, we provide a secondary marketplace (token-based system) where you can sell your stake to other investors, giving you liquidity options even before project maturity.",
    },
    {
      question: "How do I track my investment performance?",
      answer:
        "You’ll have access to a real-time dashboard powered by blockchain smart contracts. This allows you to track farm growth, livestock health, ROI projections, and payouts—giving you full visibility and trust in your investment journey.",
    },
    {
      question: "Are the farms verified before listing?",
      answer:
        "Absolutely. Every farm and livestock unit undergoes a strict vetting process including physical verification, veterinary checks, insurance coverage, and farmer background evaluation. Only farms that meet our quality and compliance standards are listed for investment.",
    },
  ];

  return (
    <Box
      id="faq"
      sx={{
        py: 12,
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 3 }}>
            <Box
              sx={{
                border: "1px solid #DEDEDE",
                borderRadius: "136px",
                my: "20px",
                width: "91px",
                height: "37px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 500,
                  color: "#000000",
                  letterSpacing: "0.5em",
                }}
              >
                FAQs
              </Typography>
            </Box>
            <Typography
              sx={{
                fontSize: { xs: "30px", sm: "50px" },
                fontWeight: 400,
                color: "#000000",
                lineHeight: "62px",
              }}
            >
              You ask,
            </Typography>
            <Typography
              sx={{
                fontSize: { xs: "30px", sm: "50px" },
                fontWeight: 600,
                color: "#000000",
                lineHeight: "62px",
              }}
            >
              We answer
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 9 }}>
            {faqs.map((faq, index) => (
              <Accordion
                key={index}
                sx={{
                  border: "none",
                  borderRadius: "20px",
                  mb: 2,
                  backgroundColor: "#FCFAF5",
                  "&:before": { display: "none" },
                  "&.Mui-expanded": { my: 2 },
                }}
              >
                <AccordionSummary
                  expandIcon={<AddIcon sx={{ color: "#000000" }} />}
                  sx={{
                    px: 4,
                    py: 3,
                    "& .MuiAccordionSummary-content": { m: 0 },
                    "&.Mui-expanded": { minHeight: "auto" },
                  }}
                >
                  <Typography
                    variant="fm-h8"
                    sx={{
                      fontWeight: 400,
                      color: "#000000",
                    }}
                  >
                    {faq.question}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ px: 4, pb: 4 }}>
                  <Typography
                    variant="fm-p1"
                    sx={{
                      fontWeight: 400,
                      color: "#000000",
                    }}
                  >
                    {faq.answer}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default FAQSection;
