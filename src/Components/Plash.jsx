import React from 'react'

const Plash = () => {
  return (
   <div className="plash">
		<div id="scene">
			<span></span>
			<div id="road">
				<div id="stripes"></div>
			</div>
		</div>
		<div className="loading">Loading<span>...</span></div>
	</div>
  )
}

export default Plash