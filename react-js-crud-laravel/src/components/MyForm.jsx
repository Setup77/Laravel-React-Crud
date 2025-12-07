import React, { Component } from "react";

class MyForm extends Component {
  state = {
    form: { first_name: "", last_name: "", email: "", isEdit: false },
    btnName: "Save",
    btnClass: "ui primary button submit-button"
  };

  isEmptyObj(obj) {
    return Object.keys(obj).length === 0;
  }

  componentDidUpdate(prevProps) {
    if (prevProps.customer !== this.props.customer && !this.isEmptyObj(this.props.customer)) {
      this.setState({
        form: { ...this.props.customer, isEdit: true },
        btnName: "Update",
        btnClass: "ui orange button submit-button"
      });
    }
  }

  onFormSubmit = event => {
    event.preventDefault();

    if (this.formValidation()) {
      this.props.onFormSubmit(this.state.form);

      this.setState({
        btnName: "Save",
        btnClass: "ui primary button submit-button",
        form: { first_name: "", last_name: "", email: "", isEdit: false }
      });
    }
  };

  handleChange = event => {
    const { name, value } = event.target;
    this.setState({
      form: { ...this.state.form, [name]: value }
    });
  };

  formValidation = () => {
    const { first_name, last_name, email } = this.state.form;

    if (!first_name || !last_name || !email) {
      alert("Tous les champs sont obligatoires");
      return false;
    }
    return true;
  };

  render() {
    return (
      <form className="ui form" onSubmit={this.onFormSubmit}>
        <div className="fields">
          <div className="four wide field">
            <label>First name</label>
            <input
              type="text"
              name="first_name"
              onChange={this.handleChange}
              value={this.state.form.first_name}
            />
          </div>

          <div className="four wide field">
            <label>Last name</label>
            <input
              type="text"
              name="last_name"
              onChange={this.handleChange}
              value={this.state.form.last_name}
            />
          </div>

          <div className="six wide field">
            <label>E-mail</label>
            <input
              type="email"
              name="email"
              onChange={this.handleChange}
              value={this.state.form.email}
            />
          </div>

          <div className="two wide field">
            <button className={this.state.btnClass} type="submit">
              {this.state.btnName}
            </button>
          </div>
        </div>
      </form>
    );
  }
}

export default MyForm;
