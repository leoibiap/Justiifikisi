import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:flutter_markdown/flutter_markdown.dart';
import '../services/ai_service.dart';
import '../models/document_model.dart';
import 'package:firebase_auth/firebase_auth.dart';
import 'package:cloud_firestore/cloud_firestore.dart';

class DocumentCreatorView extends StatefulWidget {
  final String? initialType;
  const DocumentCreatorView({super.key, this.initialType});

  @override
  State<DocumentCreatorView> createState() => _DocumentCreatorViewState();
}

class _DocumentCreatorViewState extends State<DocumentCreatorView> {
  final _promptController = TextEditingController();
  final _contextController = TextEditingController();
  String? _selectedType;
  String? _generatedContent;
  final List<String> _types = ['Petição', 'Contrato', 'Notificação', 'Parecer', 'Procuração'];

  @override
  void initState() {
    super.initState();
    _selectedType = widget.initialType ?? _types[0];
  }

  Future<void> _generate() async {
    if (_promptController.text.isEmpty) return;
    
    final aiService = Provider.of<AIService>(context, listen: false);
    final result = await aiService.generateLegalDocument(
      type: _selectedType!,
      prompt: _promptController.text,
      context: _contextController.text,
    );

    if (result != null) {
      setState(() => _generatedContent = result);
    } else {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('Erro ao gerar documento.')),
        );
      }
    }
  }

  Future<void> _save() async {
    if (_generatedContent == null) return;

    try {
      final user = FirebaseAuth.instance.currentUser;
      final doc = LegalDocument(
        id: '',
        title: '$_selectedType - ${DateTime.now().millisecond}',
        content: _generatedContent!,
        type: _selectedType!,
        createdAt: DateTime.now(),
        userId: user!.uid,
      );

      await FirebaseFirestore.instance.collection('documents').add(doc.toMap());
      
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('Documento salvo com sucesso!')),
        );
        Navigator.pop(context);
      }
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text('Erro ao salvar: $e')),
        );
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    final aiService = Provider.of<AIService>(context);

    return Scaffold(
      appBar: AppBar(
        title: const Text('Novo Documento'),
        actions: [
          if (_generatedContent != null)
            IconButton(
              icon: const Icon(Icons.save),
              onPressed: _save,
            ),
        ],
      ),
      body: _generatedContent == null ? _buildForm(aiService) : _buildResult(),
    );
  }

  Widget _buildForm(AIService aiService) {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(24.0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text('Tipo de Documento'),
          const SizedBox(height: 8),
          DropdownButtonFormField<String>(
            value: _selectedType,
            decoration: const InputDecoration(border: OutlineInputBorder()),
            items: _types.map((String value) {
              return DropdownMenuItem<String>(
                value: value,
                child: Text(value),
              );
            }).toList(),
            onChanged: (val) => setState(() => _selectedType = val),
          ),
          const SizedBox(height: 24),
          const Text('Descrição do Caso'),
          const SizedBox(height: 8),
          TextField(
            controller: _promptController,
            maxLines: 5,
            decoration: const InputDecoration(
              hintText: 'Ex: Elaborar petição inicial de divórcio consensual...',
              border: OutlineInputBorder(),
            ),
          ),
          const SizedBox(height: 24),
          const Text('Observações (Opcional)'),
          const SizedBox(height: 8),
          TextField(
            controller: _contextController,
            maxLines: 3,
            decoration: const InputDecoration(
              hintText: 'Nomes das partes, CPF, fatos específicos...',
              border: OutlineInputBorder(),
            ),
          ),
          const SizedBox(height: 40),
          ElevatedButton(
            onPressed: aiService.isGenerating ? null : _generate,
            style: ElevatedButton.styleFrom(
              backgroundColor: const Color(0xFF0052CC),
              foregroundColor: Colors.white,
            ),
            child: aiService.isGenerating
                ? const Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      SizedBox(width: 20, height: 20, child: CircularProgressIndicator(color: Colors.white, strokeWidth: 2)),
                      SizedBox(width: 12),
                      Text('Fundamentando...'),
                    ],
                  )
                : const Text('Gerar com IA'),
          ),
        ],
      ),
    );
  }

  Widget _buildResult() {
    return Column(
      children: [
        Expanded(
          child: Markdown(data: _generatedContent!),
        ),
        Padding(
          padding: const EdgeInsets.all(16.0),
          child: Row(
            children: [
              Expanded(
                child: OutlinedButton(
                  onPressed: () => setState(() => _generatedContent = null),
                  child: const Text('Refazer'),
                ),
              ),
              const SizedBox(width: 16),
              Expanded(
                child: ElevatedButton(
                  onPressed: _save,
                  child: const Text('Salvar'),
                ),
              ),
            ],
          ),
        ),
      ],
    );
  }
}
