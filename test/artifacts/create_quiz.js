const { Document, Packer, Paragraph, TextRun, AlignmentType, BorderStyle, 
        Header, Footer, PageNumber, HeadingLevel } = require('docx');
const fs = require('fs');

const doc = new Document({
  styles: {
    default: {
      document: {
        run: { font: "Arial", size: 24 } // 12pt
      }
    },
    paragraphStyles: [
      {
        id: "Title",
        name: "Title",
        basedOn: "Normal",
        next: "Normal",
        quickStyle: true,
        run: { font: "Arial", size: 36, bold: true, color: "2E75B6" },
        paragraph: { spacing: { before: 0, after: 200 }, alignment: AlignmentType.CENTER }
      },
      {
        id: "Heading1",
        name: "Heading 1",
        basedOn: "Normal",
        next: "Normal",
        quickStyle: true,
        run: { font: "Arial", size: 28, bold: true, color: "2E75B6" },
        paragraph: { spacing: { before: 300, after: 120 } }
      },
      {
        id: "Heading2",
        name: "Heading 2",
        basedOn: "Normal",
        next: "Normal",
        quickStyle: true,
        run: { font: "Arial", size: 24, bold: true, color: "5B9BD5" },
        paragraph: { spacing: { before: 200, after: 100 } }
      }
    ]
  },
  sections: [{
    properties: {
      page: {
        size: {
          width: 12240,  // US Letter
          height: 15840
        },
        margin: { top: 720, right: 720, bottom: 720, left: 720 } // 0.5 inch margins
      }
    },
    headers: {
      default: new Header({
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({ text: "Class 1 Quiz", font: "Arial", size: 20, color: "666666", italics: true })
            ]
          })
        ]
      })
    },
    footers: {
      default: new Footer({
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({ text: "Page ", font: "Arial", size: 18, color: "666666" }),
              new TextRun({ children: [PageNumber.CURRENT], font: "Arial", size: 18, color: "666666" })
            ]
          })
        ]
      })
    },
    children: [
      // Title
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 100 },
        children: [
          new TextRun({ text: "🌟 Class 1 Quiz 🌟", font: "Arial", size: 40, bold: true, color: "2E75B6" })
        ]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 300 },
        children: [
          new TextRun({ text: "English + Maths", font: "Arial", size: 26, color: "5B9BD5" })
        ]
      }),

      // Name & Date line
      new Paragraph({
        spacing: { after: 200 },
        children: [
          new TextRun({ text: "Name: ________________________     Date: ______________", font: "Arial", size: 22 })
        ]
      }),

      // Instructions
      new Paragraph({
        spacing: { after: 300 },
        children: [
          new TextRun({ text: "Instructions: ", font: "Arial", size: 22, bold: true }),
          new TextRun({ text: "Choose the correct option for each question. Circle or write the answer.", font: "Arial", size: 22 })
        ]
      }),

      // ENGLISH Section
      new Paragraph({
        spacing: { before: 200, after: 200 },
        border: {
          bottom: { style: BorderStyle.SINGLE, size: 12, color: "2E75B6" }
        },
        children: [
          new TextRun({ text: "📘 ENGLISH", font: "Arial", size: 28, bold: true, color: "2E75B6" })
        ]
      }),

      // Q1
      new Paragraph({
        spacing: { before: 160, after: 60 },
        children: [new TextRun({ text: "1. Riya is a girl. ___ is dancing.", font: "Arial", size: 24, bold: true })]
      }),
      new Paragraph({ spacing: { after: 40 }, indent: { left: 360 }, children: [new TextRun({ text: "a) He          b) She          c) It", font: "Arial", size: 22 })] }),

      // Q2
      new Paragraph({
        spacing: { before: 160, after: 60 },
        children: [new TextRun({ text: "2. Rahul is a boy. ___ is playing.", font: "Arial", size: 24, bold: true })]
      }),
      new Paragraph({ spacing: { after: 40 }, indent: { left: 360 }, children: [new TextRun({ text: "a) She          b) It          c) He", font: "Arial", size: 22 })] }),

      // Q3
      new Paragraph({
        spacing: { before: 160, after: 60 },
        children: [new TextRun({ text: "3. The cat is small. ___ is cute.", font: "Arial", size: 24, bold: true })]
      }),
      new Paragraph({ spacing: { after: 40 }, indent: { left: 360 }, children: [new TextRun({ text: "a) It          b) He          c) She", font: "Arial", size: 22 })] }),

      // Q4
      new Paragraph({
        spacing: { before: 160, after: 60 },
        children: [new TextRun({ text: "4. I have ___ apple.", font: "Arial", size: 24, bold: true })]
      }),
      new Paragraph({ spacing: { after: 40 }, indent: { left: 360 }, children: [new TextRun({ text: "a) A          b) An          c) The", font: "Arial", size: 22 })] }),

      // Q5
      new Paragraph({
        spacing: { before: 160, after: 60 },
        children: [new TextRun({ text: "5. This is ___ ball.", font: "Arial", size: 24, bold: true })]
      }),
      new Paragraph({ spacing: { after: 40 }, indent: { left: 360 }, children: [new TextRun({ text: "a) An          b) The          c) A", font: "Arial", size: 22 })] }),

      // Q6
      new Paragraph({
        spacing: { before: 160, after: 60 },
        children: [new TextRun({ text: "6. The sun is in ___ sky.", font: "Arial", size: 24, bold: true })]
      }),
      new Paragraph({ spacing: { after: 40 }, indent: { left: 360 }, children: [new TextRun({ text: "a) A          b) An          c) The", font: "Arial", size: 22 })] }),

      // Q7
      new Paragraph({
        spacing: { before: 160, after: 60 },
        children: [new TextRun({ text: "7. ___ is my pencil here.", font: "Arial", size: 24, bold: true })]
      }),
      new Paragraph({ spacing: { after: 40 }, indent: { left: 360 }, children: [new TextRun({ text: "a) This          b) That          c) Those", font: "Arial", size: 22 })] }),

      // Q8
      new Paragraph({
        spacing: { before: 160, after: 60 },
        children: [new TextRun({ text: "8. ___ is a tall tree far away.", font: "Arial", size: 24, bold: true })]
      }),
      new Paragraph({ spacing: { after: 40 }, indent: { left: 360 }, children: [new TextRun({ text: "a) This          b) That          c) These", font: "Arial", size: 22 })] }),

      // Q9
      new Paragraph({
        spacing: { before: 160, after: 60 },
        children: [new TextRun({ text: "9. I saw ___ elephant.", font: "Arial", size: 24, bold: true })]
      }),
      new Paragraph({ spacing: { after: 40 }, indent: { left: 360 }, children: [new TextRun({ text: "a) A          b) An          c) The", font: "Arial", size: 22 })] }),

      // Q10
      new Paragraph({
        spacing: { before: 160, after: 60 },
        children: [new TextRun({ text: "10. ___ is my mother.", font: "Arial", size: 24, bold: true })]
      }),
      new Paragraph({ spacing: { after: 200 }, indent: { left: 360 }, children: [new TextRun({ text: "a) He          b) It          c) She", font: "Arial", size: 22 })] }),

      // MATHS Section
      new Paragraph({
        spacing: { before: 300, after: 200 },
        border: {
          bottom: { style: BorderStyle.SINGLE, size: 12, color: "2E75B6" }
        },
        children: [
          new TextRun({ text: "🔢 MATHS", font: "Arial", size: 28, bold: true, color: "2E75B6" })
        ]
      }),

      // Q11
      new Paragraph({
        spacing: { before: 160, after: 60 },
        children: [new TextRun({ text: "11. 48 − 19 = ?", font: "Arial", size: 24, bold: true })]
      }),
      new Paragraph({ spacing: { after: 40 }, indent: { left: 360 }, children: [new TextRun({ text: "a) 28          b) 29          c) 30", font: "Arial", size: 22 })] }),

      // Q12
      new Paragraph({
        spacing: { before: 160, after: 60 },
        children: [new TextRun({ text: "12. 32 − 16 = ?", font: "Arial", size: 24, bold: true })]
      }),
      new Paragraph({ spacing: { after: 40 }, indent: { left: 360 }, children: [new TextRun({ text: "a) 16          b) 18          c) 14", font: "Arial", size: 22 })] }),

      // Q13
      new Paragraph({
        spacing: { before: 160, after: 60 },
        children: [new TextRun({ text: "13. 3 × 2 = ?", font: "Arial", size: 24, bold: true })]
      }),
      new Paragraph({ spacing: { after: 40 }, indent: { left: 360 }, children: [new TextRun({ text: "a) 5          b) 6          c) 8", font: "Arial", size: 22 })] }),

      // Q14
      new Paragraph({
        spacing: { before: 160, after: 60 },
        children: [new TextRun({ text: "14. 4 × 5 = ?", font: "Arial", size: 24, bold: true })]
      }),
      new Paragraph({ spacing: { after: 300 }, indent: { left: 360 }, children: [new TextRun({ text: "a) 15          b) 20          c) 25", font: "Arial", size: 22 })] }),

      // Answer Key Section
      new Paragraph({
        spacing: { before: 400, after: 200 },
        border: {
          bottom: { style: BorderStyle.SINGLE, size: 12, color: "70AD47" }
        },
        children: [
          new TextRun({ text: "✅ ANSWER KEY", font: "Arial", size: 28, bold: true, color: "70AD47" })
        ]
      }),

      new Paragraph({
        spacing: { after: 80 },
        children: [
          new TextRun({ text: "1. She     2. He     3. It     4. A     5. A", font: "Arial", size: 22 })
        ]
      }),
      new Paragraph({
        spacing: { after: 80 },
        children: [
          new TextRun({ text: "6. The     7. This     8. That     9. An     10. She", font: "Arial", size: 22 })
        ]
      }),
      new Paragraph({
        spacing: { after: 80 },
        children: [
          new TextRun({ text: "11. 29     12. 16     13. 6     14. 20", font: "Arial", size: 22 })
        ]
      }),

      // Note
      new Paragraph({
        spacing: { before: 300 },
        children: [
          new TextRun({ text: "Note: ", font: "Arial", size: 20, italics: true, color: "666666" }),
          new TextRun({ text: "You can hide or delete the Answer Key page when sharing with students.", font: "Arial", size: 20, italics: true, color: "666666" })
        ]
      })
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("/home/workdir/artifacts/Class1_Quiz.docx", buffer);
  console.log("Document created successfully!");
});
