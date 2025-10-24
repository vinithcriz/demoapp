import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button, Table } from 'reactstrap';
import { getSortState } from 'react-jhipster';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSort, faSortDown, faSortUp } from '@fortawesome/free-solid-svg-icons';
import { ASC, DESC } from 'app/shared/util/pagination.constants';
import { overrideSortStateWithQueryParams } from 'app/shared/util/entity-utils';
import { useAppDispatch, useAppSelector } from 'app/config/store';

import { getEntities } from './student.reducer';

import './style.css'; // styles for layout + glassy effect

const StudentPage = () => {
  const dispatch = useAppDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  const [sortState, setSortState] = useState(overrideSortStateWithQueryParams(getSortState(location, 'id'), location.search));

  const studentList = useAppSelector(state => state.student.entities);
  const loading = useAppSelector(state => state.student.loading);

  const getAllEntities = () => {
    dispatch(
      getEntities({
        sort: `${sortState.sort},${sortState.order}`,
      }),
    );
  };

  const sortEntities = () => {
    getAllEntities();
    const endURL = `?sort=${sortState.sort},${sortState.order}`;
    if (location.search !== endURL) {
      navigate(`${location.pathname}${endURL}`);
    }
  };

  useEffect(() => {
    sortEntities();
  }, [sortState.order, sortState.sort]);

  const sort = (p: string) => () => {
    setSortState({
      ...sortState,
      order: sortState.order === ASC ? DESC : ASC,
      sort: p,
    });
  };

  const handleRefresh = () => {
    sortEntities();
  };

  const getSortIcon = (field: string) => {
    if (sortState.sort !== field) {
      return faSort;
    }
    return sortState.order === ASC ? faSortUp : faSortDown;
  };

  return (
    <div className="student-page">
      {/* Header */}
      <header className="page-header">
        <h1>Student Dashboard</h1>
        <div className="header-actions">
          <Button color="info" onClick={handleRefresh} disabled={loading}>
            <FontAwesomeIcon icon="sync" spin={loading} /> Refresh
          </Button>
          <Link to="/student/new" className="btn btn-primary">
            <FontAwesomeIcon icon="plus" /> Create Student
          </Link>
        </div>
      </header>

      {/* Main area with optional sidebar */}
      <div className="page-body">
        {/* Sidebar (optional) */}
        <aside className="sidebar">
          <div className="filter-section">
            <h3>Filters</h3>
            {/* You can add filter fields here (search by name, class, etc.) */}
          </div>
        </aside>

        {/* Content area */}
        <div className="content-area">
          <div className="table-container glassy-card">
            {studentList && studentList.length > 0 ? (
              <Table responsive className="glassy-table">
                <thead className="table-header">
                  <tr>
                    <th className="hand" onClick={sort('id')}>
                      ID <FontAwesomeIcon icon={getSortIcon('id')} />
                    </th>
                    <th className="hand" onClick={sort('studentName')}>
                      Name <FontAwesomeIcon icon={getSortIcon('studentName')} />
                    </th>
                    <th className="hand" onClick={sort('className')}>
                      Class <FontAwesomeIcon icon={getSortIcon('className')} />
                    </th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {studentList.map((student, idx) => (
                    <tr key={`student-${idx}`} className="table-row">
                      <td>
                        <Button tag={Link} to={`/student/${student.id}`} color="link" size="sm">
                          {student.id}
                        </Button>
                      </td>
                      <td>{student.studentName}</td>
                      <td>{student.className}</td>
                      <td className="text-end">
                        <div className="btn-group flex-btn-group-container">
                          <Button tag={Link} to={`/student/${student.id}`} color="info" size="sm">
                            <FontAwesomeIcon icon="eye" /> View
                          </Button>
                          <Button tag={Link} to={`/student/${student.id}/edit`} color="primary" size="sm">
                            <FontAwesomeIcon icon="pencil-alt" /> Edit
                          </Button>
                          <Button onClick={() => (window.location.href = `/student/${student.id}/delete`)} color="danger" size="sm">
                            <FontAwesomeIcon icon="trash" /> Delete
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            ) : (
              !loading && <div className="alert alert-warning">No students found</div>
            )}
          </div>
        </div>
      </div>

      {/* Footer / Pagination */}
      <footer className="page-footer">{/* Here you can put pagination controls */}</footer>
    </div>
  );
};

export default StudentPage;
