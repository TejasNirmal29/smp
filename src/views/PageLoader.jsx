import React from "react";
import { Spin } from "antd";

const PageLoader = () => {
  return (
    <div style={styles.container}>
      <Spin size="large" />
      <p style={{ marginTop: 20 }}>Loading Page...</p>
    </div>
  );
};

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
};

export default PageLoader;