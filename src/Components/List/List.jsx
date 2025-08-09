import { Box, Button, Paper } from "@mui/material";
import React from "react";
import styles from './List.module.css'

const List = ({ serial, text, update, onDelete }) => {
  return (
    <Paper
    className={styles.list}
    elevation={2}
      style={{
        display: "flex",
        justifyContent: "space-between",
        margin: "20px 100px",
        padding: "0 20px",
      }}
    >
      <h3>{`${serial}: ${text}`}</h3>
      <Box className={styles.btns} sx={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <Button onClick={update} variant="contained">
          Edit
        </Button>
        <Button onClick={onDelete} variant="contained">
          Delete
        </Button>
      </Box>
    </Paper>
  );
};

export default List;
