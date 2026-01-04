const employees = [
    { id: "1", firstName: "aaa", lastName: "bbb" },
    { id: "2", firstName: "ccc", lastName: "ddd" },
    { id: "3", firstName: "eee", lastName: "xxx" }
]

exports.getAllEmployees = (req, res) => {
    res.send(employees)
}

exports.createEmployee = async (req, res) => {
    console.log(req.body);
  await employees.push(req.body)
    if (req.body !== undefined)
        res.send(employees)
    res.send(false)
}

exports.getEmployeeById = (req, res) => {
    
    const { Id } = req.params
    const emp = employees.find(x => x.id === Id)

    if (!emp)
        res.status(404).json({ err: `not Found ${Id}` })
    res.send(emp)

}