import React, { Component } from "react";
import axios from "axios";
import MyForm from "./MyForm.jsx";
import CustomerList from "./CustomerList.jsx";
import Loader from "./Loader.jsx";
import { ToastContainer, toast } from "react-toastify"; // ✅
import "react-toastify/dist/ReactToastify.css"; // ✅
import "./app.css";

class App extends Component {
  state = {
    customers: [],
    loader: false,
    customer: {},
    url: "http://127.0.0.1:8000/api/customers"
  };

  getCustomers = async () => {
    try {
      this.setState({ loader: true });
      const response = await axios.get(this.state.url);
      this.setState({ customers: response.data, loader: false });
    } catch (error) {
      toast.error("Erreur de chargement des clients ❌");
      this.setState({ loader: false });
    }
  };

  deleteCustomer = async id => {
    try {
      this.setState({ loader: true });
      await axios.delete(`${this.state.url}/${id}`);
      toast.success("Client supprimé avec succès ✅");
      this.getCustomers();
    } catch (e) {
      toast.error("Erreur lors de la suppression ❌");
      this.setState({ loader: false });
    }
  };

  createCustomer = async data => {
    try {
      this.setState({ loader: true });

      await axios.post(this.state.url, {
        first_name: data.first_name,
        last_name: data.last_name,
        email: data.email
      });

      toast.success("Client ajouté avec succès ✅");
      this.getCustomers();
    } catch (e) {
      toast.error(
        e.response?.status === 500
          ? "Email déjà utilisé ❌"
          : "Erreur serveur ❌"
      );
      this.setState({ loader: false });
    }
  };

  editCustomer = async data => {
    try {
      this.setState({ customer: {}, loader: true });

      await axios.put(`${this.state.url}/${data.id}`, {
        first_name: data.first_name,
        last_name: data.last_name,
        email: data.email
      });

      toast.info("Client modifié avec succès ✏️");
      this.getCustomers();
    } catch (e) {
      toast.error("Erreur lors de la modification ❌");
      this.setState({ loader: false });
    }
  };

  componentDidMount() {
    this.getCustomers();
  }

  onDelete = id => this.deleteCustomer(id);
  onEdit = data => this.setState({ customer: data });

  onFormSubmit = data => {
    if (data.isEdit) {
      this.editCustomer(data);
    } else {
      this.createCustomer(data);
    }
  };

  render() {
    return (
      <div>
        {/* ✅ Toast Container OBLIGATOIRE */}
        <ToastContainer position="top-left" autoClose={3000} />

        <div className="ui fixed inverted menu">
          <div className="ui container">
            <span className="header item">
              React JS CRUD with Laravel API
            </span>
          </div>
        </div>

        <div className="ui main container" style={{ marginTop: "70px" }}>
          <MyForm
            onFormSubmit={this.onFormSubmit}
            customer={this.state.customer}
          />

          {this.state.loader && <Loader />}

          <CustomerList
            customers={this.state.customers}
            onDelete={this.onDelete}
            onEdit={this.onEdit}
          />
        </div>
      </div>
    );
  }
}

export default App;
