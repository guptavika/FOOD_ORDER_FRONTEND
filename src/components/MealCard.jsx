import api from "../api";

export default function MealCard({ meal, reload }) {
  const deleteMeal = async () => {
    await api.delete(`/meals/${meal.id}`);
    reload();
  };

  return (
    <div>
      <h3>{meal.title}</h3>
      <p>{meal.description}</p>
      <img
        src={`http://localhost/uploads/${meal.image}`}
        width="100"
      />
      <button onClick={deleteMeal}>Delete</button>
    </div>
  );
}
