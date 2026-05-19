import axios from 'axios'
import { useNavigate } from 'react-router'
import { useState } from 'react'

function MealsForm() {
  const [name, setName] = useState('')
  const [calories, setCalories] = useState('')
  const [proteinsource, setProteinSource] = useState('')
  const [carbsource, setCarbSource] = useState('')
  const [fatsource, setFatSource] = useState('')
  const [picturesource, setPictureSource] = useState('')
  const [showPictureInput, setShowPictureInput] = useState(false)

  const backendUrl = import.meta.env.VITE_BACKEND_URL
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()

    const payload = {
      name: name.trim(),
      calories: Number(calories),
      proteinsource: proteinsource.trim(),
      carbsource: carbsource.trim(),
      fatsource: fatsource.trim(),
      picture: picturesource.trim(),
    }

    try {
      await axios.post(`${backendUrl}/meals`, payload)
      navigate('/meals')
    } catch (error) {
      console.error('Error creating meal:', error.response?.data || error.message)
    }
  }

  return (
    <main className="form-page">
      <section className="form-header">
        <span className="form-kicker">Meal creation</span>
        <h1>Create New Meal</h1>
        <p>Build a complete meal profile with calories and macro source details.</p>
      </section>

      <form className="form-card" onSubmit={handleSubmit}>
        <div className="form-grid">
          <label className="form-field">
            <span>Meal Name</span>
            <input
              type="text"
              placeholder="Meal Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>

          <label className="form-field">
            <span>Calories</span>
            <input
              type="number"
              placeholder="Calories"
              value={calories}
              onChange={(e) => setCalories(e.target.value)}
              required
            />
          </label>

          <label className="form-field">
            <span>Protein Source</span>
            <select
              value={proteinsource}
              onChange={(e) => setProteinSource(e.target.value)}
              required
            >
              <option value="">Select Protein Source</option>
              <option value="Chicken">Chicken</option>
              <option value="Beef">Beef</option>
              <option value="Tofu">Tofu</option>
              <option value="Beans">Beans</option>
              <option value="Fish">Fish</option>
              <option value="Eggs">Eggs</option>
              <option value="Lentils">Lentils</option>
              <option value="Quinoa">Quinoa</option>
              <option value="shrimp">Shrimp</option>

            </select>
          </label>

          <label className="form-field">
            <span>Carb Source</span>
            <select
              value={carbsource}
              onChange={(e) => setCarbSource(e.target.value)}
              required
            >
              <option value="">Select Carb Source</option>
              <option value="Rice">Rice</option>
              <option value="Pasta">Pasta</option>
              <option value="Potatoes">Potatoes</option>
              <option value="Bread">Bread</option>
            </select>
          </label>

          <label className="form-field">
            <span>Fat Source</span>
            <select
              value={fatsource}
              onChange={(e) => setFatSource(e.target.value)}
              required
            >
              <option value="">Select Fat Source</option>
              <option value="Avocado">Avocado</option>
              <option value="Olive Oil">Olive Oil</option>
              <option value="Nuts">Nuts</option>
              <option value="Butter">Butter</option>
            </select>
          </label>
        </div>

        <div className="form-actions-row">
          <button
            className="form-secondary-button"
            type="button"
            onClick={() => setShowPictureInput((prev) => !prev)}
          >
            {showPictureInput ? 'Hide Picture URL' : 'Add Picture URL'}
          </button>

          {showPictureInput && (
            <label className="form-field form-inline-field">
              <span>Picture URL</span>
              <input
                type="url"
                placeholder="Picture URL"
                value={picturesource}
                onChange={(e) => setPictureSource(e.target.value)}
              />
            </label>
          )}
        </div>

        <button className="form-primary-button" type="submit">Create Meal</button>
      </form>
    </main>
  )
}

export default MealsForm