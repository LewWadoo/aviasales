import React from "react";
import PropTypes from "prop-types";

import "./Checkbox.scss";
// import checkboxEnabledChecked from './checkbox-enabled-checked.svg';
// import checkboxEnabledUnchecked from './checkbox-enabled-unchecked.svg';

function Checkbox({ name, caption }) {
  const handleChange = () => {};

  return (
    <label className="checkbox" htmlFor={name}>
      <input
        id={name}
        name={name}
        type="checkbox"
        className="checkbox-input"
        value=""
        onChange={handleChange}
      />
      <span className="checkbox-custom" />
      {caption}
    </label>
  );
}

Checkbox.propTypes = {
  name: PropTypes.string.isRequired,
  caption: PropTypes.string.isRequired,
};

export default Checkbox;
