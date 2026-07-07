import type { Request } from 'miragejs';

import type { CreateSchoolDTO, School, SchoolRecord, UpdateSchoolDTO } from '@/features/schools/types';
import type { SchoolClassRecord } from '@/features/classes/types';

import { errorResponse, jsonResponse, nowIso, parseBody, readModel } from '../utils';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type MirageSchema = any;

function getClassSummaries(schema: MirageSchema, schoolId: string) {
  return schema
    .where('schoolClass', { schoolId })
    .models.map((schoolClass: { id: string; attrs: Pick<SchoolClassRecord, 'name'> }) => {
      const data = readModel(schoolClass);
      return { id: data.id, name: data.name };
    });
}

function serializeSchool(schema: MirageSchema, schoolId: string): School | null {
  const school = schema.find('school', schoolId);

  if (!school) {
    return null;
  }

  const data = readModel<SchoolRecord>(school);

  return {
    id: data.id,
    name: data.name,
    address: data.address,
    classes: getClassSummaries(schema, data.id),
    createdAt: data.createdAt,
    updatedAt: data.updatedAt,
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function registerSchoolRoutes(server: any) {
  server.get('/schools', (schema: MirageSchema) => {
    const schools = schema.all('school').models.map((school: { id: string }) =>
      serializeSchool(schema, school.id),
    ) as School[];

    return jsonResponse(schools);
  });

  server.get('/schools/:id', (schema: MirageSchema, request: Request) => {
    const school = serializeSchool(schema, request.params.id);

    if (!school) {
      return errorResponse('Escola não encontrada', 404);
    }

    return jsonResponse(school);
  });

  server.post('/schools', (schema: MirageSchema, request: Request) => {
    const body = parseBody<CreateSchoolDTO>(request.requestBody);

    if (!body?.name?.trim() || !body?.address?.trim()) {
      return errorResponse('Nome e endereço são obrigatórios', 400);
    }

    const timestamp = nowIso();
    const school = schema.create('school', {
      name: body.name.trim(),
      address: body.address.trim(),
      createdAt: timestamp,
      updatedAt: timestamp,
    });

    const serialized = serializeSchool(schema, school.id);

    return jsonResponse(serialized, 'Escola criada com sucesso');
  });

  server.put('/schools/:id', (schema: MirageSchema, request: Request) => {
    const school = schema.find('school', request.params.id);

    if (!school) {
      return errorResponse('Escola não encontrada', 404);
    }

    const body = parseBody<UpdateSchoolDTO>(request.requestBody);

    if (!body) {
      return errorResponse('Corpo da requisição inválido', 400);
    }

    school.update({
      ...(body.name !== undefined ? { name: body.name.trim() } : {}),
      ...(body.address !== undefined ? { address: body.address.trim() } : {}),
      updatedAt: nowIso(),
    });

    const serialized = serializeSchool(schema, school.id);

    return jsonResponse(serialized, 'Escola atualizada com sucesso');
  });

  server.delete('/schools/:id', (schema: MirageSchema, request: Request) => {
    const school = schema.find('school', request.params.id);

    if (!school) {
      return errorResponse('Escola não encontrada', 404);
    }

    schema
      .where('schoolClass', { schoolId: school.id })
      .models.forEach((schoolClass: { destroy(): void }) => {
        schoolClass.destroy();
      });

    school.destroy();

    return jsonResponse({ id: request.params.id }, 'Escola excluída com sucesso');
  });
}
