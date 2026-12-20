/**
 * ACTS-Util
 * Copyright (C) 2020-2026 Amir Czwink (amir130@hotmail.de)
 * 
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 * 
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU Affero General Public License for more details.
 * 
 * You should have received a copy of the GNU Affero General Public License
 * along with this program.  If not, see <http://www.gnu.org/licenses/>.
 * */
import { DirectoryEntry, FileSystem } from "./fs/FileSystem";
import { EncryptedFileSystem } from "./fs/EncryptedFileSystem";
import { OSFileSystem } from "./fs/OSFileSystem";
import { VirtualRootFileSystem } from "./fs/VirtualRootFileSystem";
import { WebDAVFileSystem } from "./fs/WebDAVFileSystem";
import { Promisify, ReadObjectFile } from "./fs/Util";
import { Lock } from "./Lock";
import { LockedProperty } from "./LockedProperty";
import { GlobalInjector, Injectable } from "./api/GlobalInjector";
import { Factory } from "./http/Factory";
import { DBFactory } from "./db/DBFactory";
import { DBResource } from "./db/driver/DBDriverFactory";
import { DBQueryExecutor } from "./db/DBQueryExecutor";
import { DBConnectionPool } from "./db/DBConnectionPool";
import { DBTransactionalQueryExecutor } from "./db/DBTransactionalQueryExecutor";
import { CreateTempDir, CreateTempFile } from "./fs/Temp";
import { ModuleLoader } from "./ModuleLoader";
import { FileSystemWatcher } from "./fs/FileSystemWatcher";
import { CreateDatabaseExpression } from "./db/DBExpression";
import { DateTime } from "./DateTime";
import ACTSUtilPackedEncryptionFormat from "./encryption/symmetric";
import { CalendarDate } from "./CalendarDate";
import { JSONSchemaValidator } from "./JSONSchemaValidator";

//Exports
import * as HTTP_APIServiceBase from "./http/APIServiceBase";
import * as HTTP_OperationStructure from "./http/OperationStructure";
import * as HTTP_Request from "./http/Request";
import * as HTTP_RequestHandlerChain from "./http/RequestHandlerChain";
import * as HTTP_RequestSender from "./http/RequestSender";
import * as HTTP_Response from "./http/Response";
import * as HTTP_Result from "./http/Result";
import * as HTTP_JWTVerifier from "./http/JWTVerifier";
import * as HTTP_RouterRequestHandler from "./http/RouterRequestHandler";
import * as HTTP_UploadedFile from "./http/UploadedFile";
export namespace HTTP
{
    export import APIServiceBase = HTTP_APIServiceBase.APIServiceBase;
    export import CreateResult = HTTP_Result.CreateResult;
    export import JWTVerifier = HTTP_JWTVerifier.JWTVerifier;
    export import OperationStructure = HTTP_OperationStructure.OperationStructure;
    export import ParameterStructure = HTTP_OperationStructure.ParameterStructure;
    export import Request = HTTP_Request.Request;
    export import RequestHandlerChain = HTTP_RequestHandlerChain.RequestHandlerChain;
    export import RequestSender = HTTP_RequestSender.RequestSender;
    export import ResponseHeaders = HTTP_Response.ResponseHeaders;
    export import RouterRequestHandler = HTTP_RouterRequestHandler.RouterRequestHandler;
    export import UploadedBlobRef = HTTP_UploadedFile.UploadedBlobRef;
    export import UploadedFile = HTTP_UploadedFile.UploadedFile;
}

export {
    ACTSUtilPackedEncryptionFormat,
    CalendarDate,
    CreateTempDir,
    CreateTempFile,
    DateTime,
    DBConnectionPool,
    CreateDatabaseExpression,
    DBFactory,
    DBResource,
    DBQueryExecutor,
    DBTransactionalQueryExecutor,
    DirectoryEntry,
    EncryptedFileSystem,
    Factory,
    FileSystem,
    FileSystemWatcher,
    GlobalInjector,
    Injectable,
    JSONSchemaValidator,
    Lock,
    LockedProperty,
    ModuleLoader,
    OSFileSystem,
    Promisify,
    ReadObjectFile,
    VirtualRootFileSystem,
    WebDAVFileSystem,
};