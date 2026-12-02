import { useReducer, type SubmitEvent } from 'react';

type ParticipantType = 'general' | 'student';

type FormValues = {
  name: string;
  email: string;
  participantType: ParticipantType;
  institution: string;
};

type FormErrors = Partial<Record<'name' | 'email' | 'institution', string>>;

type FormState = {
  values: FormValues;
  submitted: boolean;
};

type FormAction =
  | { type: 'set_name'; payload: string }
  | { type: 'set_email'; payload: string }
  | { type: 'set_participant_type'; payload: ParticipantType }
  | { type: 'set_institution'; payload: string }
  | { type: 'submit' }
  | { type: 'reset' };

const initialState: FormState = {
  values: {
    name: '',
    email: '',
    participantType: 'general',
    institution: '',
  },
  submitted: false,
};

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 3) {
    errors.name = 'Nama harus terdiri dari minimal 3 karakter.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Masukkan alamat email yang valid.';
  }

  if (values.participantType === 'student' && !values.institution.trim()) {
    errors.institution = 'Nama sekolah atau kampus wajib diisi.';
  }

  return errors;
}

function formReducer(state: FormState, action: FormAction): FormState {
  const { values } = state;

  switch (action.type) {
    case 'set_name':
      return {
        values: { ...values, name: action.payload },
        submitted: false,
      };
    case 'set_email':
      return {
        values: { ...values, email: action.payload },
        submitted: false,
      };
    case 'set_participant_type':
      return {
        values: {
          ...values,
          participantType: action.payload,
          institution: action.payload === 'general' ? '' : values.institution,
        },
        submitted: false,
      };
    case 'set_institution':
      return {
        values: {
          ...values,
          institution: action.payload,
        },
        submitted: false,
      };
    case 'submit':
      return { ...state, submitted: true };
    case 'reset':
      return initialState;
  }
}

function FormReducer() {
  const [state, dispatch] = useReducer(formReducer, initialState);
  const { values, submitted } = state;

  const errors = submitted ? validate(values) : {};
  const isSuccessful = submitted && Object.keys(errors).length === 0;

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    dispatch({ type: 'submit' });
  }

  return (
    <div>
      <h1>Pendaftaran</h1>
      <form onSubmit={handleSubmit}>
        <p>
          <label htmlFor="name">Nama Lengkap</label>
          <br />
          <input
            type="text"
            id="name"
            autoComplete="name"
            value={values.name}
            onChange={(event) =>
              dispatch({
                type: 'set_name',
                payload: event.target.value,
              })
            }
          />
          {errors.name && <span style={{ color: 'red' }}>{errors.name}</span>}
        </p>
        <p>
          <label htmlFor="email">Email</label>
          <br />
          <input
            type="text"
            id="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) =>
              dispatch({
                type: 'set_email',
                payload: event.target.value,
              })
            }
          />
          {errors.email && <span style={{ color: 'red' }}>{errors.email}</span>}
        </p>
        <p>
          <label htmlFor="participant-type">Status Peserta</label>
          <br />
          <select
            id="participant-type"
            value={values.participantType}
            onChange={(event) =>
              dispatch({
                type: 'set_participant_type',
                payload:
                  event.target.value === 'student' ? 'student' : 'general',
              })
            }
          >
            <option value="general">Umum</option>
            <option value="student">Pelajar</option>
          </select>
        </p>

        {values.participantType === 'student' && (
          <p>
            <label htmlFor="institution">Institusi</label>
            <br />
            <input
              type="text"
              id="institution"
              autoComplete="institution"
              value={values.institution}
              onChange={(event) =>
                dispatch({
                  type: 'set_institution',
                  payload: event.target.value,
                })
              }
            />
            {errors.institution && (
              <span style={{ color: 'red' }}>{errors.institution}</span>
            )}
          </p>
        )}

        <button type="submit">Submit</button>
        <button type="button" onClick={() => dispatch({ type: 'reset' })}>
          Reset
        </button>
      </form>

      {isSuccessful && (
        <p style={{ color: 'green' }}>
          Data valid. semua sudah benar dan pendaftaran berhasil
        </p>
      )}
    </div>
  );
}
export default FormReducer;
