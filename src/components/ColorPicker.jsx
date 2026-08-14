import { useState } from "react";

function ColorPicker() {
    const [bgcolor, setBgColor] = useState("#ffffff");

    return (
        <div style={{backgroundColor:bgcolor}}>
            <h3>เลือกสีพื้นหลังที่ชอบ</h3>
            <button onClick={() => setBgColor("#fee2e2")}> สีเเดงอ่อน</button>
            <button onClick={() => setBgColor("#d1fae5")}> style={{margin: "0 10px"}} สีเขียวอ่อน</button>
            <button onClick={() => setBgColor("#e0f2fe")}> สีฟ้าอ่อน</button>
        </div>
    );

}
export default ColorPicker;