// helper function for creating elements
// usage optional
// example:
//   // h1 with link as child
//   const a = createElement('a', {href: '/foo'})
//   a.textContent = 'foo'
//   const h1 = createElement('h1', {id: 'foo'}, a)
function createElement(type, attrs, ...children) {
  const ele = document.createElement(type);

  // add element attributes
  for (const prop in attrs) {
    if (attrs.hasOwnProperty(prop)) {
      ele.setAttribute(prop, attrs[prop]);
    }
  }

  // add child nodes to element
  children.forEach(c => ele.appendChild(typeof c === 'string' ? document.createTextNode(c) : c));

  return ele;
}


document.addEventListener('DOMContentLoaded', () => {
  // All our code will go here
  console.log('DOM loaded!');

  fetch('/questions')
    .then(response => response.json())
    .then(questions => {
      console.log('Question received: ', questions);

      const main = document.querySelector('main');

      questions.forEach(question => {
        // create a container div
        const questionDiv = document.createElement('div');
        // create and add quetion heading 
        const h2 = document.createElement('h2');
        h2.textContent = question.question;
        questionDiv.appendChild(h2);

        // create a list for answers 
        const ul = document.createElement('ul');

        question.answers.forEach(answer => {
          const li = document.createElement('li');
          li.textContent = answer;
          ul.appendChild(li);
        });

        questionDiv.appendChild(ul);
        
        // create an answer button 
        const btn = document.createElement('button');
        btn.textContent = 'Add an answer';
        questionDiv.appendChild(btn);

        main.appendChild(questionDiv);

      });
    })
    .catch(error => {
      console.log('Error fetching questions: ', error);
    })


  const btnShowModal = document.getElementById('btn-show-modal-question');
  const modalQuestion = document.getElementById('modal-question');

  console.log('Button:', btnShowModal);  // Add this
  console.log('Modal:', modalQuestion);  // Add this

  btnShowModal.addEventListener('click', () => {
    console.log("Button clicked!");
    modalQuestion.showModal();
  });

  // close model when Cancel is clicked 
  const closeButtons = document.querySelectorAll('.close');
  closeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      modalQuestion.close();
    });
  });


  // handle ask buttons click 
  const createQuestionBtn = document.getElementById('create-question');
  const questionTextInput = document.getElementById('question-text');

  createQuestionBtn.addEventListener('click', () => {
    const questionText = questionTextInput.value;

    // make sure theres something entered 

    if (!questionText.trim()){
      console.log('No question text entered');
      return;
    }

    console.log('Submitting question:', questionText);

    fetch('/questions/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ question: questionText })
    })
      .then(response => response.json())
      .then(data => {
        console.log('Server response:', data);

        if (data.error){
          console.error('Error:', data.error);
          return;
        }

        // create elements and add to page
        const main = document.querySelector('main');

        const questionDiv = document.createElement('div');
        const h2 = document.createElement('h2');
        h2.textContent = data.question;
        questionDiv.appendChild(h2);

        const ul = document.createElement('ul');
        questionDiv.appendChild(ul);

        const btn = document.createElement('button');
        btn.textContent = 'Add an answer';
        questionDiv.appendChild(btn);

        main.appendChild(questionDiv);

        // close modal and clear input
        modalQuestion.close();
        questionTextInput.value = '';
      })
      .catch(error => {
        console.error('Fetch error:', error);
      });
  });

});
