
function RegisterForm() {
const [email, setEmail] = useState("");
const handleRegister = (e) => {
    e.preventDefault();
    alert(`ยืนยันการลงทะเบียนด้วยอีเมล: ${email}`);
};
return (
    <div>
        <form onSubmit={handleRegister}>
            <input
                type="email"
                value={email}
                onChange={() => setEmail(e.target.value)}
                />
                <button type="submit">ยืนยันการลงทะเบียน</button>
        </form>
    </div>
); 
}
