import React from 'react';

class About extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      title: "CV",
      contact: {
        name: "Mouhib Benzina",
        profile: "pic2.PNG.jpg",
        email: "mouhibbenzina13@gmail.com"
      },
      skillvalue: "",
      skills: [
        { id: 1, skill: "React" },
        { id: 2, skill: "JavaScript" },
        { id: 3, skill: "HTML/CSS" }
      ]
    };
  }

  // Two-way binding (étape 22)
  setSkill = (event) => {
    this.setState({ skillvalue: event.target.value });
  };

  // Ajouter une skill (étape 23)
  addSkill = (event) => {
    event.preventDefault();
    if (!this.state.skillvalue.trim()) return;
    const lastId = this.state.skills.length > 0
      ? [...this.state.skills].pop().id
      : 0;
    const skill = {
      id: lastId + 1,
      skill: this.state.skillvalue,
    };
    this.setState({
      skills: [...this.state.skills, skill],
      skillvalue: ""
    });
  };

  render() {
    return (
      <div className="mt-3">

        {/* Card 1 - Contact */}
        <div className="card mb-3">
          <div className="card-header">
            <label><strong>{this.state.title}</strong></label>
          </div>
          <div className="card-body">
            <div className="row align-items-center">
              <div className="col-auto">
                <img
                  width={100}
                  src={this.state.contact.profile}
                  alt="profile"
                  className="rounded"
                />
              </div>
              <div className="col">
                <ul className="list-group">
                  <li className="list-group-item">{this.state.contact.name}</li>
                  <li className="list-group-item">{this.state.contact.email}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Formulaire - Ajouter une skill (étape 20) */}
        <form onSubmit={this.addSkill} className="mb-3">
          <div className="row g-2">
            <div className="col">
              <input
                type="text"
                name="skill"
                className="form-control"
                placeholder="New Skill"
                value={this.state.skillvalue}
                onChange={this.setSkill}
              />
            </div>
            <div className="col-auto">
              <button className="btn btn-primary" type="submit">Add</button>
            </div>
          </div>
        </form>

        {/* Card 2 - Skills (étape 18) */}
        <div className="card">
          <div className="card-header">
            Skills {this.state.skillvalue && (
              <span className="badge bg-secondary ms-2">{this.state.skillvalue}</span>
            )}
          </div>
          <div className="card-body">
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Skills</th>
                </tr>
              </thead>
              <tbody>
                {this.state.skills.map((sk, index) => (
                  <tr key={index}>
                    <td>{sk.id}</td>
                    <td>{sk.skill}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    );
  }
}

export default About;
