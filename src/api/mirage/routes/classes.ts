import type { Request } from 'miragejs';

import type {
  CreateClassDTO,
  SchoolClass,
  SchoolClassRecord,
  Shift,
  UpdateClassDTO,
} from '@/features/classes/types';

import {
  errorResponse,
  jsonResponse,
  nowIso,
  parseBody,
  readModel,
} from '../utils';

const validShifts: Shift[] = ['morning', 'afternoon', 'night'];

type MirageSchema = any;

function serializeClass(model: {
  id: string;
  attrs: SchoolClassRecord;
}): SchoolClass {
  const data = readModel(model);

  return {
    id: data.id,
    schoolId: data.schoolId,
    name: data.name,
    shift: data.shift,
    academicYear: Number(data.academicYear),
    createdAt: data.createdAt,
    updatedAt: data.updatedAt,
  };
}

export function registerClassRoutes(server: any) {
  server.get(
    '/schools/:schoolId/classes',
    (schema: MirageSchema, request: Request) => {
      const school = schema.find('school', request.params.schoolId);

      if (!school) {
        return errorResponse('Escola não encontrada', 404);
      }

      const classes = schema
        .where('schoolClass', { schoolId: school.id })
        .models.map(serializeClass);

      return jsonResponse(classes);
    },
  );

  server.post(
    '/schools/:schoolId/classes',
    (schema: MirageSchema, request: Request) => {
      const school = schema.find('school', request.params.schoolId);

      if (!school) {
        return errorResponse('Escola não encontrada', 404);
      }

      const body = parseBody<CreateClassDTO>(request.requestBody);

      if (!body?.name?.trim()) {
        return errorResponse('Nome da turma é obrigatório', 400);
      }

      if (!validShifts.includes(body.shift)) {
        return errorResponse('Turno inválido', 400);
      }

      if (
        !body.academicYear ||
        body.academicYear < 2000 ||
        body.academicYear > 2100
      ) {
        return errorResponse('Ano letivo inválido', 400);
      }

      const timestamp = nowIso();
      const schoolClass = schema.create('schoolClass', {
        schoolId: school.id,
        name: body.name.trim(),
        shift: body.shift,
        academicYear: body.academicYear,
        createdAt: timestamp,
        updatedAt: timestamp,
      });

      return jsonResponse(
        serializeClass(schoolClass),
        'Turma criada com sucesso',
      );
    },
  );

  server.put('/classes/:id', (schema: MirageSchema, request: Request) => {
    const schoolClass = schema.find('schoolClass', request.params.id);

    if (!schoolClass) {
      return errorResponse('Turma não encontrada', 404);
    }

    const body = parseBody<UpdateClassDTO>(request.requestBody);

    if (!body) {
      return errorResponse('Corpo da requisição inválido', 400);
    }

    if (body.shift && !validShifts.includes(body.shift)) {
      return errorResponse('Turno inválido', 400);
    }

    if (
      body.academicYear !== undefined &&
      (body.academicYear < 2000 || body.academicYear > 2100)
    ) {
      return errorResponse('Ano letivo inválido', 400);
    }

    schoolClass.update({
      ...(body.name !== undefined ? { name: body.name.trim() } : {}),
      ...(body.shift !== undefined ? { shift: body.shift } : {}),
      ...(body.academicYear !== undefined
        ? { academicYear: body.academicYear }
        : {}),
      updatedAt: nowIso(),
    });

    return jsonResponse(
      serializeClass(schoolClass),
      'Turma atualizada com sucesso',
    );
  });

  server.delete('/classes/:id', (schema: MirageSchema, request: Request) => {
    const schoolClass = schema.find('schoolClass', request.params.id);

    if (!schoolClass) {
      return errorResponse('Turma não encontrada', 404);
    }

    const classId = schoolClass.id;
    schoolClass.destroy();

    return jsonResponse({ id: classId }, 'Turma excluída com sucesso');
  });
}
