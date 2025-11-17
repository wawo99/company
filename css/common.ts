const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 800,
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 4,
};

const tableContainer = {
  width: "100%",
  overflowX: "auto",
  height: 300,
  border: "1px solid #353535ff",
};
const tableColumnHeaderFix = {
  position: "sticky",
  top: 0,
  left: 0,
  zIndex: 5,
  width: 300,
  backgroundColor: "#1b1b1bff",
  color: "#757575ff",
  whiteSpace: "nowrap",
  padding: "8px",
  borderRight: "1px solid #a2a2a2ff !important",
};
const tableColumnHeaderScrollFix = {
  position: "sticky",
  top: 0,
  zIndex: 4,
  width: 300,
  backgroundColor: "#1b1b1bff",
  color: "#757575ff",
  whiteSpace: "nowrap",
  padding: "8px",
  borderRight: "1px solid #a2a2a2ff !important",
};
const tableColumnFix = {
  position: "sticky",
  top: 0,
  left: 0,
  zIndex: 3,
  width: 300,
  backgroundColor: "#343434ff",
  color: "#757575ff",
  whiteSpace: "nowrap",
  padding: "8px",
  borderRight: "1px solid #a2a2a2ff !important",
};
const tableColumnScroll = {
  textAlign: "center",
  width: 80,
  zIndex: 2,
  backgroundColor: "#0a0a0aff",
  color: "#757575ff",
};
const buttonIconStyle = {
  width: 26,
  height: 26,
  cursor: "pointer",
  margin: "0 15px",
  color: "#f2f2f2ff",
  transition: "background-color 400ms ease, color 300ms ease",
  "&:hover": {
    color: "#9ab7ecff",
    transition: "background-color 150ms ease",
  },
};

const buttonTopStyle = {
  borderRadius: "8px",
  boxShadow: 2,
  "& .MuiButton-root": {
    color: "#f2f2f2ff",
    borderColor: "#4f4f4fff",
    fontWeight: "bold",
    padding: "8px 16px",
    "&:hover": {
      backgroundColor: "#f2f2f2ff",
      color: "#9ab7ecff",
    },
  },
};

const buttonTopIconStyle = {
  width: 12,
  height: 12,
  cursor: "pointer",
  color: "#f2f2f2ff",
};

const buttonSuccessStyle = {
  color: "#7A5AF8",
};
const buttonFailedStyle = {
  color: "#FF4D4D",
};
const buttonUpStyle = {
  color: "#4CAF50",
  // opacity: 0.5,
};
const buttonDownStyle = {
  color: "#99b6f5ff",
  // opacity: 0.2,
};
const buttonPromptStyle = {
  cursor: "pointer",
  color: "#ffffffff",
  "&:hover": {
    color: "#c549f6ff",
  },
};

const toggleStyle = {
  "&:hover": {
    backgroundColor: "#f2f2f2ff",
    color: "#9ab7ecff",
    "& svg": {
      color: "#9ab7ecff",
    },
  },
};

const counterLabel = {
  borderRadius: "16px",
  backgroundColor: "#555555ff",
  color: "#838383ff",
  padding: "2px 8px",
};

export {
  style,
  tableContainer,
  tableColumnFix,
  tableColumnHeaderFix,
  tableColumnHeaderScrollFix,
  tableColumnScroll,
  buttonTopStyle,
  buttonIconStyle,
  buttonTopIconStyle,
  buttonSuccessStyle,
  buttonFailedStyle,
  buttonUpStyle,
  buttonDownStyle,
  buttonPromptStyle,
  toggleStyle,
  counterLabel,
};
