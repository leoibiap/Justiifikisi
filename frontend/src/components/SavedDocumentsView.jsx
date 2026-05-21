/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, { useState, useEffect } from 'react';
import c from 'clsx';
import useStore from '../lib/store';
import { deleteDocument, addNotification, setCurrentView } from '../lib/actions';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';

export default function SavedDocumentsView() {
  const { user } = useStore();
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDocId, setSelectedDocId] = useState(null);

  useEffect(() => {
    if (!user || !db) {
        setLoading(false);
        return;
    }

    const q = query(
        collection(db, 'documents'),
        where('userId', '==', user.uid),
        orderBy('updatedAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setDocuments(docs);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'documents');
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const filteredDocs = documents.filter(doc => 
    doc.title?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    doc.content?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
  };

  return (
    <div className="database-view-container animate-in">
      <div className="database-header">
        <div>
            <h2><span className="icon">description</span> Documentos Salvos</h2>
            <p className="text-muted">Gerencie seus arquivos de texto editados e salvos na nuvem.</p>
        </div>
        <div className="search-bar-compact">
            <span className="icon">search</span>
            <input 
                type="text" 
                placeholder="Pesquisar documentos..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
      </div>

      {loading ? (
        <div className="loader"><span className="icon">hourglass_empty</span></div>
      ) : filteredDocs.length === 0 ? (
        <div className="empty-state-message">
          <p>{searchTerm ? 'Nenhum documento encontrado para esta busca.' : 'Você ainda não salvou nenhum documento editado.'}</p>
          {!searchTerm && (
              <button className="button primary" onClick={() => setCurrentView('home')}>
                Criar Novo
              </button>
          )}
        </div>
      ) : (
        <div className="documents-list">
          {filteredDocs.map(doc => (
            <div 
              key={doc.id} 
              className={c("document-item-card group", { active: selectedDocId === doc.id })}
              onClick={() => setSelectedDocId(doc.id)}
            >
              <div className="doc-icon-box">
                <span className="icon filled">description</span>
              </div>
              <div className="doc-main-info">
                <h3>{doc.title || 'Sem título'}</h3>
                <div className="doc-meta-grid">
                    <span><span className="icon">event</span> {formatDate(doc.updatedAt)}</span>
                    <span className="doc-type-tag">{doc.documentType || 'Geral'}</span>
                </div>
              </div>
              <div className="doc-item-actions">
                <button 
                    className="iconButton" 
                    onClick={() => {
                        // In a real app, this would open an editor. 
                        // For now, we show a notification.
                        addNotification('Funcionalidade de edição em desenvolvimento. Você pode visualizar o conteúdo no console.', 'info');
                        console.log('Document Content:', doc.content);
                    }}
                >
                  <span className="icon">edit</span>
                  <span className="tooltip">Editar</span>
                </button>
                <button 
                    className="iconButton delete"
                    onClick={() => {
                        if(confirm('Deseja excluir este documento permanentemente?')) {
                            deleteDocument(doc.id);
                        }
                    }}
                >
                  <span className="icon">delete</span>
                  <span className="tooltip">Excluir</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
