import React, { Component } from "react";

class MyForm extends Component {
  state = {
   open: false,
    title: "Enregistrer un client",
  avatarPreview: null,      // ✅ preview local
  currentAvatar: null,      // ✅ avatar existant
  form: {
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    profession: "",
    localisation: "",
    description: "",
    avatar: undefined,
    isEdit: false
  },
  btnName: "Save",
  btnClass: "ui primary button submit-button"
};

isEmptyObj = obj => {
  return !obj || Object.keys(obj).length === 0;
};



componentDidUpdate(prevProps) {
  if (
    prevProps.customer !== this.props.customer &&
    !this.isEmptyObj(this.props.customer)
  ) {
    this.setState({
      open: true,
      title: "Modifier l’enregistrement",
      currentAvatar: this.props.customer.avatar, // ✅
      avatarPreview: null,
      form: {
        id: this.props.customer.id,
        first_name: this.props.customer.first_name || "",
        last_name: this.props.customer.last_name || "",
        email: this.props.customer.email || "",
        phone: this.props.customer.phone || "",
        profession: this.props.customer.profession || "",
        localisation: this.props.customer.localisation || "",
        description: this.props.customer.description || "",
        avatar: undefined,
        isEdit: true
      }
    });

    // ✅ scroll vers le haut
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

handleAvatarChange = e => {
  const file = e.target.files[0];

  if (file) {
    this.setState({
      avatarPreview: URL.createObjectURL(file),
      form: { ...this.state.form, avatar: file }
    });
  }
};




  toggleAccordion = () => {
    this.setState(prev => ({ open: !prev.open }));
  };

  handleChange = e => {
    const { name, value, files } = e.target;
    this.setState({
      form: {
        ...this.state.form,
        [name]: files ? files[0] : value
      }
    });
  };

  validateForm = () => {
    const { first_name, last_name, email, phone } = this.state.form;
    if (!first_name || !last_name || !email || !phone) {
      alert("Les champs obligatoires sont manquants");
      return false;
    }
    return true;
  };

onSubmit = e => {
  e.preventDefault();
  if (!this.validateForm()) return;

  const data = new FormData();

  // ✅ ID EN PREMIER
  if (this.state.form.isEdit && this.state.form.id) {
    data.append("id", this.state.form.id);
  }

  Object.entries(this.state.form).forEach(([key, value]) => {
    if (value !== null && value !== undefined && key !== "id") {
      data.append(key, value);
    }
  });

  this.props.onFormSubmit(data);

  // ✅ RESET COMPLET APRÈS ADD / UPDATE
  this.setState({
    open: false,                 // 🔽 fermer accordéon
    title: "Enregistrer un client",
    avatarPreview: null,         // 🧹 vider preview
    currentAvatar: null,         // 🧹 enlever avatar courant
    form: {
      first_name: "",
      last_name: "",
      email: "",
      phone: "",
      profession: "",
      localisation: "",
      description: "",
      avatar: null,
      isEdit: false
    }
  });
};



  render() {
    const { open, title, form } = this.state;

    return (
      <div className="ui styled fluid accordion">
      <div
  className="title active"
  onClick={this.toggleAccordion}
  style={{
    backgroundColor: form.isEdit ? "#db2828" : "#444",
    color: "#fff",
    textAlign: "center",
    padding: "15px",
    fontSize: "18px"
  }}
>
  <i className="dropdown icon"></i>
  {title}
</div>


        {open && (
          <div className="content active">
            <form className="ui form" onSubmit={this.onSubmit}>
              <div className="two fields">
                <div className="field">
                  <label>Prénom *</label>
                  <input name="first_name" value={form.first_name} onChange={this.handleChange} />
                </div>

                <div className="field">
                  <label>Nom *</label>
                  <input name="last_name" value={form.last_name} onChange={this.handleChange} />
                </div>
              </div>

              <div className="two fields">
                <div className="field">
                  <label>Email *</label>
                <input type="email" name="email" value={form.email} onChange={this.handleChange} disabled={form.isEdit}  />

                </div>

                <div className="field">
                  <label>Téléphone *</label>
                  <input name="phone" value={form.phone} onChange={this.handleChange} />
                </div>
              </div>

              <div className="two fields">
                <div className="field">
                  <label>Profession</label>
                  <input name="profession" value={form.profession} onChange={this.handleChange} />
                </div>

                <div className="field">
                  <label>Localisation</label>
                  <input name="localisation" value={form.localisation} onChange={this.handleChange} />
                </div>
              </div>

              <div className="field">
                <label>Description</label>
            <textarea name="description" value={this.state.form.description} onChange={this.handleChange} />
             </div>

<div className="field text-center">
  <label className="form-label d-block">Avatar</label>

  {(this.state.avatarPreview || this.state.currentAvatar) && (
    <img
      src={
        this.state.avatarPreview
          ? this.state.avatarPreview
          : `http://127.0.0.1:8000/storage/avatars/${this.state.currentAvatar}`
      }
      alt="avatar"
      className="rounded-circle mb-2 border"
      width="100"
      height="100"
    />
  )}

  <label className="btn btn-outline-primary btn-sm">
    Choisir une image
    <input
      type="file"
      accept="image/*"
      hidden
      onChange={this.handleAvatarChange}
    />
  </label>
</div>


              <button className="ui primary button" type="submit">
                {form.isEdit ? "Mettre à jour" : "Enregistrer"}
              </button>
            </form>
          </div>
        )}
      </div>
    );
  }
}

export default MyForm;
