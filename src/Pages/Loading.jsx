import React from "react";

const Loading = () => {
    return (
        <div style={styles.wrapper}>
            <div style={styles.loader}></div>
            <h2 style={styles.text}>Loading, please wait...</h2>
        </div>
    );
};

const styles = {
    wrapper: {
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f5f7fa",
    },
    loader: {
        width: "60px",
        height: "60px",
        border: "6px solid #ddd",
        borderTop: "6px solid #ff9800",
        borderRadius: "50%",
        animation: "spin 1s linear infinite",
    },
    text: {
        marginTop: "20px",
        fontSize: "18px",
        color: "#555",
    },
};

export default Loading;
