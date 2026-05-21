import 'package:flutter/foundation.dart';
import 'package:google_generative_ai/google_generative_ai.dart';
import 'dart:io';

class AIService with ChangeNotifier {
  // Usually API Keys should be in environment variables or remote config
  // In AI Studio environment we use the provided key
  static const String _apiKey = "AIzaSyBUG3RCXdOWehMo9yKJNheFG5YiOK85F8w";

  bool _isGenerating = false;
  bool get isGenerating => _isGenerating;

  Future<String?> generateLegalDocument({
    required String type,
    required String prompt,
    required String context,
  }) async {
    _isGenerating = true;
    notifyListeners();

    try {
      final model = GenerativeModel(
        model: 'gemini-1.5-flash', // Using 1.5 flash for better mobile performance
        apiKey: _apiKey,
      );

      final fullPrompt = """
Você é um advogado brasileiro experiente. 
Gere um(a) $type baseado no seguinte pedido:
$prompt

Contexto adicional:
$context

O documento deve seguir rigorosamente a legislação brasileira (CPC/2015, CC/2002, etc.) e a boa prática forense. 
Use linguagem técnica, formal e persuasiva.
""";

      final content = [Content.text(fullPrompt)];
      final response = await model.generateContent(content);

      _isGenerating = false;
      notifyListeners();
      return response.text;
    } catch (e) {
      _isGenerating = false;
      notifyListeners();
      if (kDebugMode) print('Erro na geração da IA: $e');
      return null;
    }
  }
}
