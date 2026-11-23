import { useState, useEffect } from 'react'
import { Link } from 'react-router'
import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import 'dayjs/locale/fr'

dayjs.extend(relativeTime)
dayjs.locale('fr')

function groupByRow(tutorials) {
  const rows = []
  tutorials.forEach((tutorial, i) => {
    const row = Math.floor(i/3)
    if (!rows[row]) rows[row] = []
    rows[row].push(tutorial)
  })
  return rows
}

function Tutorials() {
  const [tutorials, setTutorials] = useState([])

  useEffect(() => {
    fetch('http://localhost:5984/tutobox/_all_docs?include_docs=true')
      .then(response => response.json())
      .then(data => setTutorials((data.rows || []).map(({doc}) => doc)))
  }, [])

  const tutorialsByRow = groupByRow(tutorials)
  return (
    <main className="container">
      {tutorialsByRow.map((x, i) =>
        <div key={i} className="grid">
          {x.map((y, j) =>
            <TutorialPreview {...y} key={j} />
          )}
        </div>
      )}
    </main>
  )
}

function TutorialPreview({_id, heading, issued, section}) {
  return (
    <article>
      <header>
        <span className="tag"> {section} </span>
        <time> {dayjs(issued).fromNow()} </time>
      </header>
      <Link to={`/tutorials/${_id}`}>
        <h2>{heading}</h2>
      </Link>
    </article>
  )
}

export default Tutorials
