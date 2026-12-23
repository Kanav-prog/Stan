export default function Covers({ selected = 0 }) {
  return (
    <fieldset>
      <legend>Choose a cover</legend>
      <div className="grid grid-cols-4 gap-3 mt-2">
        {['Sunrise', 'Stripes', 'Bloom', 'Dusk'].map((name, i) => (
          <label key={name}>
            <input
              className="sr-only peer"
              type="radio"
              name="cover"
              value={i}
              defaultChecked={i === selected}
              aria-label={name}
            />
            <img
              alt=""
              className="rounded-xl cursor-pointer peer-checked:ring-3 peer-focus:ring-3 ring-offset-2"
              src={'/cover' + i + '.svg'}
            />
          </label>
        ))}
      </div>
    </fieldset>
  )
}
