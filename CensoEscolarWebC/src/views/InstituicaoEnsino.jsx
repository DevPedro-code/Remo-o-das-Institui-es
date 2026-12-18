
import { useEffect, useState } from 'react';
import { Col, Row, Table, Button } from 'react-bootstrap';
import { FaTrash } from 'react-icons/fa';

const InstituicaoEnsino = () => {
  const [instituicoesEnsino, setInstituicoesEnsino] = useState([]);

  // Busca as instituições na API
  useEffect(() => {
    fetch('http://localhost:5000/instituicoesensino')
      .then((response) => response.json())
      .then((dados) => {
        setInstituicoesEnsino(dados);
      });
  }, []);

  // Remove uma instituição
  const removerHandleClick = (id) => {
    if (!window.confirm('Deseja realmente remover esta Instituição de Ensino?')) {
      return;
    }

    fetch(`http://localhost:5000/instituicoesensino/${id}`, {
      method: 'DELETE',
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Status ${response.status}`);
        }

        // Remove a instituição da lista local
        setInstituicoesEnsino((anteriores) =>
          anteriores.filter((ie) => ie.id !== id)
        );
      })
      .catch((error) => {
        console.log('Erro ao remover a IE.', error);
      });
  };

  // Ordena da maior para a menor quantidade de matrículas
  const top10 = [...instituicoesEnsino]
    .sort((a, b) => b.qt_mat_bas - a.qt_mat_bas)
    .slice(0, 10);

  return (
    <>
      <Row className="pt-4">
        <Col>
          <h2>Top 10 IEs com mais matrículas na Paraíba</h2>
        </Col>
      </Row>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>Nome</th>
            <th>Município</th>
            <th>Matrículas (total)</th>
            <th>Infantil</th>
            <th>Fundamental</th>
            <th>Médio</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          {top10.map((instituicaoEnsino, i) => (
            <tr key={instituicaoEnsino.id}>
              <td>{i + 1}</td>
              <td>{instituicaoEnsino.no_entidade}</td>
              <td>{instituicaoEnsino.no_municipio}</td>
              <td>{instituicaoEnsino.qt_mat_bas}</td>
              <td>{instituicaoEnsino.qt_mat_inf ?? 0}</td>
              <td>{instituicaoEnsino.qt_mat_fund ?? 0}</td>
              <td>{instituicaoEnsino.qt_mat_med ?? 0}</td>
              <td>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => removerHandleClick(instituicaoEnsino.id)}
                >
                  <FaTrash />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
};

export default InstituicaoEnsino;
