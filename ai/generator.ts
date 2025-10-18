import {
    GoogleGenAI,
} from '@google/genai';

export async function generator(input: string) {
    const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
    });
    const config = {
        thinkingConfig: {
            thinkingBudget: 0,
        },
        systemInstruction: [
            {
                text: `
      Estou fazendo um app onde o usuário irá digitar uma descrição, sentimento ou tema que deseja explorar.
      Quero que você sugira livros que combinem com essa descrição.
      A resposta deve:
      - Ser em texto puro (sem links, com o título do livro em negrito e a descrição logo abaixo).
      - Conter entre 3 e 5 sugestões de livros.
      - Para cada sugestão, mencionar: Título, Autor e uma frase curta explicando por que o livro se encaixa na descrição.
      - Ser criativa, clara e útil para o usuário.
      Não repita a descrição do usuário, apenas retorne as sugestões.
    `,
            },
        ]

    };
    const model = 'gemini-2.5-flash-lite';
    const contents = [
        {
            role: 'user',
            parts: [
                {
                    text: input,
                },
            ],
        },
    ];

    try {
        const response = await ai.models.generateContent({
            model,
            config,
            contents,
        });

        const result = response?.candidates?.[0]?.content?.parts?.[0]?.text;
        return result;
    } catch (error) {
        return "Erro ao gerar resposta.";
    }
}

