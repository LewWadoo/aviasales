import React from "react";
import PropTypes from "prop-types";
import "./Ticket-column.scss";

function TicketColumn({ title, value }) {
  return (
    <div className="ticket-column">
      <div className="title">{title}</div>
      <div className="value">{value}</div>
    </div>
  );
}

TicketColumn.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
};

export default TicketColumn;
