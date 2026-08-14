import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    const buttonStyle = {
        padding: "8px 16px",
        fontSize: "16px",
        borderRadius: "6px",
        border: "none",
        color: "#ffffff",
        cursor: "pointer",
        fontWeight: "bold",
    };

    return (
        <div style={{ textAlign: "center", padding: "20px" }}>
            <h2>จำนวนปัจจุบัน: {count}</h2>
            <button
                onClick={() => setCount(count - 1)}
                style={{
                    ...buttonStyle,
                    backgroundColor: "#dc3545",
                }}
            >
                ลดลง(-)
            </button>

            <button onClick={() => setCount(0)} style={{ marginLeft: "10px" }}>reset </button>
            <button onClick={() => setCount(count + 1)}
                style={{
                    ...buttonStyle,
                    backgroundColor: "#51dc35",
                    marginLeft: "10px",
                }}
            >
                เพิ่มขึ้น(+)

            </button>
        </div >
    );
}

export default Counter;