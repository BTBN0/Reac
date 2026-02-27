const StudentCard = ({ name, grade, skill }) => {
    return (
        <div className="student-card">
            <h3 style={{ color: '#c6b2b2ff', marginTop: 0 }}>👨‍🎓 {name}</h3>
            <p><strong>Анги:</strong> {grade}</p>
            <p><strong>Ур чадвар:</strong> {skill}</p>
        </div>
    );
};
export default StudentCard;