import React, { Component } from "react";
import DataTable from "react-data-table-component";

class CustomerList extends Component {
  state = {
    search: ""
  };

  onDelete = id => {
    this.props.onDelete(id);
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
        cell: row => (
          <>
            <button
              className="ui button mini blue"
              onClick={() => this.onEdit(row)}
            >
              Éditer
            </button>

            <button
              className="ui button mini red"
              onClick={() => this.onDelete(row.id)}
            >
              Supprimer
            </button>
          </>
        ),
        width: "200px"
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
          highlightOnHover
          striped
          responsive
        />
      </div>
    );
  }
}

export default CustomerList;
