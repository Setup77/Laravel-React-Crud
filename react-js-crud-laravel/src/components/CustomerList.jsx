import React, { Component } from "react";
import DataTable from "react-data-table-component";

class CustomerList extends Component {
state = {
  search: "",
  showDeleteModal: false,
  showInfoModal: false,
  selectedId: null,
  selectedCustomer: null
};

  // ✅ ICI — helpers dates (React)
  formatRelativeDate = date => {
    const diff = Math.floor(
      (new Date() - new Date(date)) / (1000 * 60 * 60 * 24)
    );

    if (diff === 0) return "aujourd’hui";
    if (diff === 1) return "il y a 1 jour";
    return `il y a ${diff} jours`;
  };

  formatFullDate = date => {
    return new Date(date).toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "long",
      year: "numeric"
    });
  };


onDelete = id => {
  this.setState({ showDeleteModal: true, selectedId: id });
};

onInfo = customer => {
  this.setState({ showInfoModal: true, selectedCustomer: customer });
};

closeModals = () => {
  this.setState({
    showDeleteModal: false,
    showInfoModal: false,
    selectedId: null,
    selectedCustomer: null
  });
};

confirmDelete = () => {
  this.props.onDelete(this.state.selectedId);
  this.closeModals();
};




  onEdit = data => {
    this.props.onEdit(data);
  };

  handleSearch = e => {
    this.setState({ search: e.target.value });
  };

  render() {
    const { customers } = this.props;
    const { search } = this.state;

    const columns = [
      {
        name: "#",
        selector: row => row.id,
        width: "80px",
        sortable: true
      },
      {
        name: "Nom",
        selector: row => `${row.first_name} ${row.last_name}`,
        sortable: true
      },
      {
        name: "Email",
        selector: row => row.email,
        sortable: true
      },
{
  name: "Actions",
  width: "160px",
  cell: row => (
    <div className="d-flex justify-content-center gap-3 action-icons">

      {/* Infos */}
      <i
        className="bi bi-info-circle-fill text-info action-icon"
        title="Voir les infos"
        onClick={() => this.onInfo(row)}
      ></i>

      {/* Edit */}
      <i
        className="bi bi-pencil-square text-primary action-icon"
        title="Modifier"
        onClick={() => this.onEdit(row)}
      ></i>

      {/* Delete */}
      <i
        className="bi bi-trash-fill text-danger action-icon"
        title="Supprimer"
         onClick={() => this.onDelete(row.id)}
      ></i>

    </div>
  )
}


    ];

    const filteredCustomers = customers.filter(c =>
      `${c.first_name} ${c.last_name} ${c.email}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );

    return (
      <div className="data">
        {/* ✅ Champ de recherche */}
        <div className="ui input fluid" style={{ marginBottom: "10px" }}>
          <input
            type="text"
            placeholder="Rechercher un client..."
            value={search}
            onChange={this.handleSearch}
          />
        </div>

        {/* ✅ DataTable */}
        <DataTable
          columns={columns}
          data={filteredCustomers}
          pagination
          paginationPerPage={25}        // ✅ 25 par défaut
          paginationRowsPerPageOptions={[10, 25, 50, 100]} // (optionnel)
          highlightOnHover
          striped
          responsive
        />

        {/* Modal Bootstrap */}
{this.state.showDeleteModal  && (
  <>
    <div className="modal fade show d-block" tabIndex="-1">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">

          <div className="modal-header">
            <h5 className="modal-title text-danger">
              Confirmation de suppression
            </h5>
            <button
              type="button"
              className="btn-close"
              onClick={this.closeModal}
            ></button>
          </div>

          <div className="modal-body text-center">
            <p>
              Voulez-vous vraiment supprimer ce client ?
              <br />
              <strong className="text-danger">
                Cette action est irréversible.
              </strong>
            </p>
          </div>

          <div className="modal-footer justify-content-center">
            <button
              className="btn btn-secondary"
              onClick={this.closeModals}
            >
              Annuler
            </button>

            <button
              className="btn btn-danger"
              onClick={this.confirmDelete}
            >
              Supprimer
            </button>
          </div>

        </div>
      </div>
    </div>

    {/* Backdrop */}
    <div className="modal-backdrop fade show"></div>
  </>
)}


{/* MODAL INFOS CLIENT */}
{this.state.showInfoModal && this.state.selectedCustomer && (
  <>
    <div className="modal fade show d-block" tabIndex="-1">
      <div className="modal-dialog modal-dialog-centered modal-lg modal-dialog-scrollable">
        <div className="modal-content">

          <div className="modal-header">
            <h5 className="modal-title">
              Détails du client
            </h5>
            <button className="btn-close" onClick={this.closeModals}></button>
          </div>

          <div className="modal-body">
  {/* Avatar + Identité */}
  <div className="row align-items-center mb-4">
    <div className="col-md-4 text-center">
      <img
        src={`http://127.0.0.1:8000/storage/avatars/${this.state.selectedCustomer.avatar}`}
        alt="avatar"
        className="rounded-circle border mb-2"
        width="120"
        height="120"
      />
    </div>

    <div className="col-md-8">
      <h5 className="mb-1">
        {this.state.selectedCustomer.first_name}{" "}
        {this.state.selectedCustomer.last_name}
      </h5>
      <p className="mb-1">
        <i className="bi bi-envelope"></i>{" "}
        {this.state.selectedCustomer.email}
      </p>
      <p className="mb-0">
        <i className="bi bi-telephone"></i>{" "}
        {this.state.selectedCustomer.phone}
      </p>
    </div>
  </div>

  {/* Infos */}
  <div className="row mb-3">
    <div className="col-md-6">
      <p><strong>Profession :</strong> {this.state.selectedCustomer.profession || "-"}</p>
      <p><strong>Localisation :</strong> {this.state.selectedCustomer.localisation || "-"}</p>
    </div>

    <div className="col-md-6">
      <p
        title={`le ${this.formatFullDate(this.state.selectedCustomer.created_at)}`}
        className="d-flex justify-content-between"
      >
        <span><strong>Créé :</strong></span>
        <small className="text-muted">{this.formatRelativeDate(this.state.selectedCustomer.created_at)}</small>
      </p>

      <p
        title={`le ${this.formatFullDate(this.state.selectedCustomer.updated_at)}`}
        className="d-flex justify-content-between"
      >
        <span><strong>Modifié :</strong></span>
        <small className="text-muted">{this.formatRelativeDate(this.state.selectedCustomer.updated_at)}</small>
      </p>
    </div>
  </div>

  {/* Description */}
  <div className="card bg-light">
    <div className="card-body">
      <p className="card-text mb-0">
        {this.state.selectedCustomer.description || "Aucune description"}
      </p>
    </div>
  </div>

</div>

          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={this.closeModals}>
              Fermer
            </button>
          </div>

        </div>
      </div>
    </div>

    <div className="modal-backdrop fade show"></div>
  </>
)}


      </div>
    );
  }
}

export default CustomerList;
